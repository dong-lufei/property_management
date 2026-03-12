import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni"; // 必须引入 UniApp 插件
import AutoImport from "unplugin-auto-import/vite"; // 可选：自动导入 API

export default defineConfig(({ mode }) => {
	return {
		plugins: [
			uni(),
			AutoImport({
				imports: ["vue", "uni-app"], // 自动注入 uni-app API
			}),
		],
	};
});