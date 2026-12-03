import {defineConfig} from "@playwright/test";
export default defineConfig({
 testDir:"./tests",use:{baseURL:"http://127.0.0.1:4329",browserName:"chromium",viewport:{width:800,height:600}},
 webServer:{command:"npm exec -- astro preview --host 127.0.0.1 --port 4329",url:"http://127.0.0.1:4329",reuseExistingServer:false,timeout:60000}
});
