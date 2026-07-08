import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import crypto from "node:crypto";
import { componentTagger } from "lovable-tagger";

/**
 * Dev-only API for Razorpay so the payment flow works on localhost without PHP.
 * It mirrors public/api/*.php: creates a real Razorpay order and verifies the
 * payment signature. In production the PHP files on the host handle this.
 */
function razorpayDevApi(env: Record<string, string>): Plugin {
  const keyId = env.VITE_RAZORPAY_KEY_ID || "rzp_live_SVre9l5hwAIZwz";
  const keySecret = env.RAZORPAY_KEY_SECRET || "YYixdrGLLjWvZVlCmjRc9GLj";

  return {
    name: "razorpay-dev-api",
    apply: "serve",
    configureServer(server) {
      if (keyId.startsWith("rzp_live_")) {
        server.config.logger.warn(
          "\n⚠️  Razorpay DEV API is using LIVE keys — payments are REAL charges!\n" +
            "   For safe local testing, put TEST keys in .env.local:\n" +
            "   VITE_RAZORPAY_KEY_ID=rzp_test_xxx\n" +
            "   RAZORPAY_KEY_SECRET=your_test_secret\n",
        );
      }

      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || "").split("?")[0];
        const isCreate = url.endsWith("/create-razorpay-order.php") || url.endsWith("/create-razorpay-order");
        const isVerify = url.endsWith("/verify-razorpay-payment.php") || url.endsWith("/verify-razorpay-payment");

        if (req.method !== "POST" || (!isCreate && !isVerify)) return next();

        // Read the JSON body
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk as Buffer);
        let body: any = {};
        try {
          body = JSON.parse(Buffer.concat(chunks).toString() || "{}");
        } catch {
          body = {};
        }

        res.setHeader("Content-Type", "application/json");

        try {
          if (isCreate) {
            const amountPaise = Math.round(Number(body.amount) * 100);
            const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
            const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Basic ${auth}`,
              },
              body: JSON.stringify({
                amount: amountPaise,
                currency: "INR",
                receipt: body.orderId,
                notes: {
                  customerEmail: body.customerEmail,
                  customerName: body.customerName,
                },
              }),
            });
            const data: any = await rzpRes.json();

            if (!rzpRes.ok || !data?.id) {
              res.statusCode = rzpRes.status || 500;
              res.end(JSON.stringify({ error: data?.error?.description || "Failed to create Razorpay order" }));
              return;
            }

            res.statusCode = 200;
            res.end(
              JSON.stringify({
                success: true,
                razorpayOrderId: data.id,
                amount: body.amount,
                keyId,
                customerName: body.customerName,
                customerEmail: body.customerEmail,
                customerPhone: body.customerPhone,
              }),
            );
            return;
          }

          // Verify signature
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
          const expected = crypto
            .createHmac("sha256", keySecret)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest("hex");
          const verified = expected === razorpay_signature;

          res.statusCode = verified ? 200 : 400;
          res.end(
            JSON.stringify({
              verified,
              message: verified
                ? "Payment verified successfully"
                : "Payment verification failed - Invalid signature",
              razorpay_payment_id,
              razorpay_order_id,
            }),
          );
        } catch (e: any) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: e?.message || "Dev API error" }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [
      react(),
      razorpayDevApi(env),
      mode === "development" && componentTagger(),
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
