import { getAutoStart, getRuntimeMode } from "./path.js";
import { GSCoreManager, manager } from "./gscore/manager.js";
import apiRouter from "./api-router.js";
import { adminCommand, forwardedCommand, ownerCommand } from "./gscore/commands.js";
import { deliver } from "./gscore/delivery.js";
import { defineChildren, defineRouter, lazy, logger } from "alemonjs";

//#region src/index.ts
const responseRouter = defineRouter([
	{
		regular: adminCommand,
		selects: ["message.create", "private.message.create"],
		handler: lazy(() => import("./response/admin.js"))
	},
	{
		regular: ownerCommand,
		selects: ["message.create", "private.message.create"],
		handler: lazy(() => import("./response/owner-claim.js"))
	},
	{
		regular: forwardedCommand,
		selects: ["message.create", "private.message.create"],
		handler: lazy(() => import("./gscore/bridge.js"))
	}
]);
manager.setMessageHandler(async (reply, context) => {
	await deliver(reply, context);
});
var src_default = defineChildren({
	register() {
		return {
			responseRouter,
			koaRouter: apiRouter
		};
	},
	onCreated() {
		(async () => {
			if (getRuntimeMode() === "local" && getAutoStart()) try {
				const status = await manager.status();
				if (status.installed && !status.running) await manager.start();
				else if (status.running) logger.info("[alemonjs-load-gscore] 已连接正在运行的本地 GsCore，不重复启动");
			} catch (error) {
				logger.error(`[alemonjs-load-gscore] GsCore 自动启动失败：${error instanceof Error ? error.message : String(error)}`);
			}
			else {
				const running = await manager.refresh();
				logger.info(running ? `[alemonjs-load-gscore] 已连接 GsCore ${manager.transport === "websocket" ? "WebSocket" : "HTTP"} 服务` : "[alemonjs-load-gscore] GsCore 未连接；请执行 /gs安装 或检查 GsCore 配置");
			}
		})();
	}
});

//#endregion
export { GSCoreManager, src_default as default, manager };