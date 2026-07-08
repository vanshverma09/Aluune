// vite.config.ts
import { defineConfig, loadEnv } from "file:///C:/Users/VANSH_VERMA/Downloads/Aluune-main/Aluune-main/node_modules/vite/dist/node/index.js";
import react from "file:///C:/Users/VANSH_VERMA/Downloads/Aluune-main/Aluune-main/node_modules/@vitejs/plugin-react-swc/index.js";
import path from "path";
import crypto from "node:crypto";
import { componentTagger } from "file:///C:/Users/VANSH_VERMA/Downloads/Aluune-main/Aluune-main/node_modules/lovable-tagger/dist/index.js";
var __vite_injected_original_dirname = "C:\\Users\\VANSH_VERMA\\Downloads\\Aluune-main\\Aluune-main";
function razorpayDevApi(env) {
  const keyId = env.VITE_RAZORPAY_KEY_ID || "rzp_live_SVre9l5hwAIZwz";
  const keySecret = env.RAZORPAY_KEY_SECRET || "YYixdrGLLjWvZVlCmjRc9GLj";
  return {
    name: "razorpay-dev-api",
    apply: "serve",
    configureServer(server) {
      if (keyId.startsWith("rzp_live_")) {
        server.config.logger.warn(
          "\n\u26A0\uFE0F  Razorpay DEV API is using LIVE keys \u2014 payments are REAL charges!\n   For safe local testing, put TEST keys in .env.local:\n   VITE_RAZORPAY_KEY_ID=rzp_test_xxx\n   RAZORPAY_KEY_SECRET=your_test_secret\n"
        );
      }
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || "").split("?")[0];
        const isCreate = url.endsWith("/create-razorpay-order.php") || url.endsWith("/create-razorpay-order");
        const isVerify = url.endsWith("/verify-razorpay-payment.php") || url.endsWith("/verify-razorpay-payment");
        if (req.method !== "POST" || !isCreate && !isVerify) return next();
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        let body = {};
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
                Authorization: `Basic ${auth}`
              },
              body: JSON.stringify({
                amount: amountPaise,
                currency: "INR",
                receipt: body.orderId,
                notes: {
                  customerEmail: body.customerEmail,
                  customerName: body.customerName
                }
              })
            });
            const data = await rzpRes.json();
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
                customerPhone: body.customerPhone
              })
            );
            return;
          }
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;
          const expected = crypto.createHmac("sha256", keySecret).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
          const verified = expected === razorpay_signature;
          res.statusCode = verified ? 200 : 400;
          res.end(
            JSON.stringify({
              verified,
              message: verified ? "Payment verified successfully" : "Payment verification failed - Invalid signature",
              razorpay_payment_id,
              razorpay_order_id
            })
          );
        } catch (e) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: e?.message || "Dev API error" }));
        }
      });
    }
  };
}
var vite_config_default = defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false
      }
    },
    plugins: [
      react(),
      razorpayDevApi(env),
      mode === "development" && componentTagger()
    ].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__vite_injected_original_dirname, "./src")
      }
    }
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxWQU5TSF9WRVJNQVxcXFxEb3dubG9hZHNcXFxcQWx1dW5lLW1haW5cXFxcQWx1dW5lLW1haW5cIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXFZBTlNIX1ZFUk1BXFxcXERvd25sb2Fkc1xcXFxBbHV1bmUtbWFpblxcXFxBbHV1bmUtbWFpblxcXFx2aXRlLmNvbmZpZy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvVkFOU0hfVkVSTUEvRG93bmxvYWRzL0FsdXVuZS1tYWluL0FsdXVuZS1tYWluL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnLCBsb2FkRW52LCB0eXBlIFBsdWdpbiB9IGZyb20gXCJ2aXRlXCI7XG5pbXBvcnQgcmVhY3QgZnJvbSBcIkB2aXRlanMvcGx1Z2luLXJlYWN0LXN3Y1wiO1xuaW1wb3J0IHBhdGggZnJvbSBcInBhdGhcIjtcbmltcG9ydCBjcnlwdG8gZnJvbSBcIm5vZGU6Y3J5cHRvXCI7XG5pbXBvcnQgeyBjb21wb25lbnRUYWdnZXIgfSBmcm9tIFwibG92YWJsZS10YWdnZXJcIjtcblxuLyoqXG4gKiBEZXYtb25seSBBUEkgZm9yIFJhem9ycGF5IHNvIHRoZSBwYXltZW50IGZsb3cgd29ya3Mgb24gbG9jYWxob3N0IHdpdGhvdXQgUEhQLlxuICogSXQgbWlycm9ycyBwdWJsaWMvYXBpLyoucGhwOiBjcmVhdGVzIGEgcmVhbCBSYXpvcnBheSBvcmRlciBhbmQgdmVyaWZpZXMgdGhlXG4gKiBwYXltZW50IHNpZ25hdHVyZS4gSW4gcHJvZHVjdGlvbiB0aGUgUEhQIGZpbGVzIG9uIHRoZSBob3N0IGhhbmRsZSB0aGlzLlxuICovXG5mdW5jdGlvbiByYXpvcnBheURldkFwaShlbnY6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4pOiBQbHVnaW4ge1xuICBjb25zdCBrZXlJZCA9IGVudi5WSVRFX1JBWk9SUEFZX0tFWV9JRCB8fCBcInJ6cF9saXZlX1NWcmU5bDVod0FJWnd6XCI7XG4gIGNvbnN0IGtleVNlY3JldCA9IGVudi5SQVpPUlBBWV9LRVlfU0VDUkVUIHx8IFwiWVlpeGRyR0xMald2WlZsQ21qUmM5R0xqXCI7XG5cbiAgcmV0dXJuIHtcbiAgICBuYW1lOiBcInJhem9ycGF5LWRldi1hcGlcIixcbiAgICBhcHBseTogXCJzZXJ2ZVwiLFxuICAgIGNvbmZpZ3VyZVNlcnZlcihzZXJ2ZXIpIHtcbiAgICAgIGlmIChrZXlJZC5zdGFydHNXaXRoKFwicnpwX2xpdmVfXCIpKSB7XG4gICAgICAgIHNlcnZlci5jb25maWcubG9nZ2VyLndhcm4oXG4gICAgICAgICAgXCJcXG5cdTI2QTBcdUZFMEYgIFJhem9ycGF5IERFViBBUEkgaXMgdXNpbmcgTElWRSBrZXlzIFx1MjAxNCBwYXltZW50cyBhcmUgUkVBTCBjaGFyZ2VzIVxcblwiICtcbiAgICAgICAgICAgIFwiICAgRm9yIHNhZmUgbG9jYWwgdGVzdGluZywgcHV0IFRFU1Qga2V5cyBpbiAuZW52LmxvY2FsOlxcblwiICtcbiAgICAgICAgICAgIFwiICAgVklURV9SQVpPUlBBWV9LRVlfSUQ9cnpwX3Rlc3RfeHh4XFxuXCIgK1xuICAgICAgICAgICAgXCIgICBSQVpPUlBBWV9LRVlfU0VDUkVUPXlvdXJfdGVzdF9zZWNyZXRcXG5cIixcbiAgICAgICAgKTtcbiAgICAgIH1cblxuICAgICAgc2VydmVyLm1pZGRsZXdhcmVzLnVzZShhc3luYyAocmVxLCByZXMsIG5leHQpID0+IHtcbiAgICAgICAgY29uc3QgdXJsID0gKHJlcS51cmwgfHwgXCJcIikuc3BsaXQoXCI/XCIpWzBdO1xuICAgICAgICBjb25zdCBpc0NyZWF0ZSA9IHVybC5lbmRzV2l0aChcIi9jcmVhdGUtcmF6b3JwYXktb3JkZXIucGhwXCIpIHx8IHVybC5lbmRzV2l0aChcIi9jcmVhdGUtcmF6b3JwYXktb3JkZXJcIik7XG4gICAgICAgIGNvbnN0IGlzVmVyaWZ5ID0gdXJsLmVuZHNXaXRoKFwiL3ZlcmlmeS1yYXpvcnBheS1wYXltZW50LnBocFwiKSB8fCB1cmwuZW5kc1dpdGgoXCIvdmVyaWZ5LXJhem9ycGF5LXBheW1lbnRcIik7XG5cbiAgICAgICAgaWYgKHJlcS5tZXRob2QgIT09IFwiUE9TVFwiIHx8ICghaXNDcmVhdGUgJiYgIWlzVmVyaWZ5KSkgcmV0dXJuIG5leHQoKTtcblxuICAgICAgICAvLyBSZWFkIHRoZSBKU09OIGJvZHlcbiAgICAgICAgY29uc3QgY2h1bmtzOiBCdWZmZXJbXSA9IFtdO1xuICAgICAgICBmb3IgYXdhaXQgKGNvbnN0IGNodW5rIG9mIHJlcSkgY2h1bmtzLnB1c2goY2h1bmsgYXMgQnVmZmVyKTtcbiAgICAgICAgbGV0IGJvZHk6IGFueSA9IHt9O1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGJvZHkgPSBKU09OLnBhcnNlKEJ1ZmZlci5jb25jYXQoY2h1bmtzKS50b1N0cmluZygpIHx8IFwie31cIik7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIGJvZHkgPSB7fTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJlcy5zZXRIZWFkZXIoXCJDb250ZW50LVR5cGVcIiwgXCJhcHBsaWNhdGlvbi9qc29uXCIpO1xuXG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgaWYgKGlzQ3JlYXRlKSB7XG4gICAgICAgICAgICBjb25zdCBhbW91bnRQYWlzZSA9IE1hdGgucm91bmQoTnVtYmVyKGJvZHkuYW1vdW50KSAqIDEwMCk7XG4gICAgICAgICAgICBjb25zdCBhdXRoID0gQnVmZmVyLmZyb20oYCR7a2V5SWR9OiR7a2V5U2VjcmV0fWApLnRvU3RyaW5nKFwiYmFzZTY0XCIpO1xuICAgICAgICAgICAgY29uc3QgcnpwUmVzID0gYXdhaXQgZmV0Y2goXCJodHRwczovL2FwaS5yYXpvcnBheS5jb20vdjEvb3JkZXJzXCIsIHtcbiAgICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgICAgICAgIEF1dGhvcml6YXRpb246IGBCYXNpYyAke2F1dGh9YCxcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgYm9keTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgICAgIGFtb3VudDogYW1vdW50UGFpc2UsXG4gICAgICAgICAgICAgICAgY3VycmVuY3k6IFwiSU5SXCIsXG4gICAgICAgICAgICAgICAgcmVjZWlwdDogYm9keS5vcmRlcklkLFxuICAgICAgICAgICAgICAgIG5vdGVzOiB7XG4gICAgICAgICAgICAgICAgICBjdXN0b21lckVtYWlsOiBib2R5LmN1c3RvbWVyRW1haWwsXG4gICAgICAgICAgICAgICAgICBjdXN0b21lck5hbWU6IGJvZHkuY3VzdG9tZXJOYW1lLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBjb25zdCBkYXRhOiBhbnkgPSBhd2FpdCByenBSZXMuanNvbigpO1xuXG4gICAgICAgICAgICBpZiAoIXJ6cFJlcy5vayB8fCAhZGF0YT8uaWQpIHtcbiAgICAgICAgICAgICAgcmVzLnN0YXR1c0NvZGUgPSByenBSZXMuc3RhdHVzIHx8IDUwMDtcbiAgICAgICAgICAgICAgcmVzLmVuZChKU09OLnN0cmluZ2lmeSh7IGVycm9yOiBkYXRhPy5lcnJvcj8uZGVzY3JpcHRpb24gfHwgXCJGYWlsZWQgdG8gY3JlYXRlIFJhem9ycGF5IG9yZGVyXCIgfSkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHJlcy5zdGF0dXNDb2RlID0gMjAwO1xuICAgICAgICAgICAgcmVzLmVuZChcbiAgICAgICAgICAgICAgSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgICAgIHN1Y2Nlc3M6IHRydWUsXG4gICAgICAgICAgICAgICAgcmF6b3JwYXlPcmRlcklkOiBkYXRhLmlkLFxuICAgICAgICAgICAgICAgIGFtb3VudDogYm9keS5hbW91bnQsXG4gICAgICAgICAgICAgICAga2V5SWQsXG4gICAgICAgICAgICAgICAgY3VzdG9tZXJOYW1lOiBib2R5LmN1c3RvbWVyTmFtZSxcbiAgICAgICAgICAgICAgICBjdXN0b21lckVtYWlsOiBib2R5LmN1c3RvbWVyRW1haWwsXG4gICAgICAgICAgICAgICAgY3VzdG9tZXJQaG9uZTogYm9keS5jdXN0b21lclBob25lLFxuICAgICAgICAgICAgICB9KSxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gVmVyaWZ5IHNpZ25hdHVyZVxuICAgICAgICAgIGNvbnN0IHsgcmF6b3JwYXlfb3JkZXJfaWQsIHJhem9ycGF5X3BheW1lbnRfaWQsIHJhem9ycGF5X3NpZ25hdHVyZSB9ID0gYm9keTtcbiAgICAgICAgICBjb25zdCBleHBlY3RlZCA9IGNyeXB0b1xuICAgICAgICAgICAgLmNyZWF0ZUhtYWMoXCJzaGEyNTZcIiwga2V5U2VjcmV0KVxuICAgICAgICAgICAgLnVwZGF0ZShgJHtyYXpvcnBheV9vcmRlcl9pZH18JHtyYXpvcnBheV9wYXltZW50X2lkfWApXG4gICAgICAgICAgICAuZGlnZXN0KFwiaGV4XCIpO1xuICAgICAgICAgIGNvbnN0IHZlcmlmaWVkID0gZXhwZWN0ZWQgPT09IHJhem9ycGF5X3NpZ25hdHVyZTtcblxuICAgICAgICAgIHJlcy5zdGF0dXNDb2RlID0gdmVyaWZpZWQgPyAyMDAgOiA0MDA7XG4gICAgICAgICAgcmVzLmVuZChcbiAgICAgICAgICAgIEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICAgICAgdmVyaWZpZWQsXG4gICAgICAgICAgICAgIG1lc3NhZ2U6IHZlcmlmaWVkXG4gICAgICAgICAgICAgICAgPyBcIlBheW1lbnQgdmVyaWZpZWQgc3VjY2Vzc2Z1bGx5XCJcbiAgICAgICAgICAgICAgICA6IFwiUGF5bWVudCB2ZXJpZmljYXRpb24gZmFpbGVkIC0gSW52YWxpZCBzaWduYXR1cmVcIixcbiAgICAgICAgICAgICAgcmF6b3JwYXlfcGF5bWVudF9pZCxcbiAgICAgICAgICAgICAgcmF6b3JwYXlfb3JkZXJfaWQsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICApO1xuICAgICAgICB9IGNhdGNoIChlOiBhbnkpIHtcbiAgICAgICAgICByZXMuc3RhdHVzQ29kZSA9IDUwMDtcbiAgICAgICAgICByZXMuZW5kKEpTT04uc3RyaW5naWZ5KHsgZXJyb3I6IGU/Lm1lc3NhZ2UgfHwgXCJEZXYgQVBJIGVycm9yXCIgfSkpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9LFxuICB9O1xufVxuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IG1vZGUgfSkgPT4ge1xuICBjb25zdCBlbnYgPSBsb2FkRW52KG1vZGUsIHByb2Nlc3MuY3dkKCksIFwiXCIpO1xuXG4gIHJldHVybiB7XG4gICAgc2VydmVyOiB7XG4gICAgICBob3N0OiBcIjo6XCIsXG4gICAgICBwb3J0OiA4MDgwLFxuICAgICAgaG1yOiB7XG4gICAgICAgIG92ZXJsYXk6IGZhbHNlLFxuICAgICAgfSxcbiAgICB9LFxuICAgIHBsdWdpbnM6IFtcbiAgICAgIHJlYWN0KCksXG4gICAgICByYXpvcnBheURldkFwaShlbnYpLFxuICAgICAgbW9kZSA9PT0gXCJkZXZlbG9wbWVudFwiICYmIGNvbXBvbmVudFRhZ2dlcigpLFxuICAgIF0uZmlsdGVyKEJvb2xlYW4pLFxuICAgIHJlc29sdmU6IHtcbiAgICAgIGFsaWFzOiB7XG4gICAgICAgIFwiQFwiOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCBcIi4vc3JjXCIpLFxuICAgICAgfSxcbiAgICB9LFxuICB9O1xufSk7XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQWdXLFNBQVMsY0FBYyxlQUE0QjtBQUNuWixPQUFPLFdBQVc7QUFDbEIsT0FBTyxVQUFVO0FBQ2pCLE9BQU8sWUFBWTtBQUNuQixTQUFTLHVCQUF1QjtBQUpoQyxJQUFNLG1DQUFtQztBQVd6QyxTQUFTLGVBQWUsS0FBcUM7QUFDM0QsUUFBTSxRQUFRLElBQUksd0JBQXdCO0FBQzFDLFFBQU0sWUFBWSxJQUFJLHVCQUF1QjtBQUU3QyxTQUFPO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixPQUFPO0FBQUEsSUFDUCxnQkFBZ0IsUUFBUTtBQUN0QixVQUFJLE1BQU0sV0FBVyxXQUFXLEdBQUc7QUFDakMsZUFBTyxPQUFPLE9BQU87QUFBQSxVQUNuQjtBQUFBLFFBSUY7QUFBQSxNQUNGO0FBRUEsYUFBTyxZQUFZLElBQUksT0FBTyxLQUFLLEtBQUssU0FBUztBQUMvQyxjQUFNLE9BQU8sSUFBSSxPQUFPLElBQUksTUFBTSxHQUFHLEVBQUUsQ0FBQztBQUN4QyxjQUFNLFdBQVcsSUFBSSxTQUFTLDRCQUE0QixLQUFLLElBQUksU0FBUyx3QkFBd0I7QUFDcEcsY0FBTSxXQUFXLElBQUksU0FBUyw4QkFBOEIsS0FBSyxJQUFJLFNBQVMsMEJBQTBCO0FBRXhHLFlBQUksSUFBSSxXQUFXLFVBQVcsQ0FBQyxZQUFZLENBQUMsU0FBVyxRQUFPLEtBQUs7QUFHbkUsY0FBTSxTQUFtQixDQUFDO0FBQzFCLHlCQUFpQixTQUFTLElBQUssUUFBTyxLQUFLLEtBQWU7QUFDMUQsWUFBSSxPQUFZLENBQUM7QUFDakIsWUFBSTtBQUNGLGlCQUFPLEtBQUssTUFBTSxPQUFPLE9BQU8sTUFBTSxFQUFFLFNBQVMsS0FBSyxJQUFJO0FBQUEsUUFDNUQsUUFBUTtBQUNOLGlCQUFPLENBQUM7QUFBQSxRQUNWO0FBRUEsWUFBSSxVQUFVLGdCQUFnQixrQkFBa0I7QUFFaEQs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
