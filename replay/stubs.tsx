const action = { sessionId: '1', isBuiltIn: true, id: 'translate', name: 'Translate' }
export default () => null
export const isMac = true,
  useWindowInitData = () => action,
  SELECTION_BUILTIN_ACTION_ID = { TRANSLATE: 'translate' },
  usePreference = (k) => [k.endsWith('opacity') ? 100 : false],
  ipcApi = { request: async () => {} },
  useIpcOn = () => {},
  toast = { success() {}, error() {} },
  loggerService = { withContext: () => ({ error() {} }) },
  readTextAloud = async () => {}
