//#region src/gscore/commands.ts
const adminCommand = /^\/gs/i;
const ownerCommand = /^\/我是主人\s*$/;
const forwardedCommand = /^\/(?!gs|我是主人\s*$)\S/i;
function coreText(input, prefix) {
	if (input === "/重置网页控制台密码") return prefix() + input.slice(1);
	return input.replace(/^\/确认码\s+([a-zA-Z0-9]+)$/, "$1");
}

//#endregion
export { adminCommand, coreText, forwardedCommand, ownerCommand };