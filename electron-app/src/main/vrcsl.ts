import { ipcMain } from 'electron';
import * as VRCSL from 'vrcsl.js';

const vrcsl = new VRCSL.Client({
  appName: 'VRCSpace',
  appDescription: 'VRCSpace is a tool for VRChat management and utility.',
  scopes: [VRCSL.Scopes.VRCHAT_ALL],
  tokenStore: new VRCSL.JsonFileStore('vrcsl_token.json')
});

ipcMain.handle("vrcsl:connect", async () => {
  try {
    await vrcsl.connect();
    if (!vrcsl.isAuthenticated) await vrcsl.register();
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: error instanceof Error ? error.message : String(error) };
  }
});

ipcMain.on("vrcsl:isAuthenticated", (event) => {
  event.returnValue = vrcsl.isAuthenticated;
});