/** 终端能力 preload bridge */
import { ipcRenderer } from 'electron';

import { IPC_CHANNELS } from '../shared/channels';

export const terminalApi = {
  spawn: (cmd: string, args?: string[]): Promise<string> =>
    ipcRenderer.invoke(IPC_CHANNELS.TERMINAL_SPAWN, { cmd, args }),

  /** 订阅 terminal:data 事件，返回取消函数 */
  onData: (handler: (data: string) => void): (() => void) => {
    const listener = (_e: unknown, data: string): void => handler(data);
    ipcRenderer.on(IPC_CHANNELS.TERMINAL_DATA, listener);
    return () => ipcRenderer.removeListener(IPC_CHANNELS.TERMINAL_DATA, listener);
  },
};
