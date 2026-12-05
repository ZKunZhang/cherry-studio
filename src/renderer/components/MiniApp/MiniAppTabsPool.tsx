import type { WebviewTag } from 'electron'
import { useCallback, useEffect, useState } from 'react'

import { useCommandContextKey } from '@renderer/hooks/command'
import { useMiniAppRuntime, useMiniAppRuntimeBinding } from '@renderer/hooks/useMiniAppRuntime'
import { ipcApi } from '@renderer/ipc'
import { webviewRuntimeService, type WebviewResource } from '@renderer/services/WebviewRuntimeService'
import { cn } from '@renderer/utils/style'
import type { MiniApp } from '@shared/data/types/miniApp'

import WebviewContainer from './WebviewContainer'

function MiniAppGuest({
  resource,
  app,
  poolVisible,
  secondary,
  split,
  onFocusChange
}: {
  resource: WebviewResource
  app: MiniApp
  poolVisible: boolean
  secondary: boolean
  split: boolean
  onFocusChange: (appId: string, focused: boolean) => void
}) {
  const { key, source, instance, visible, element } = resource
  const { appId, kind } = app
  const bind = useCallback(
    (_appId: string, guest: WebviewTag | null) => webviewRuntimeService.bind(key, instance, guest),
    [key, instance]
  )
  const loaded = useCallback(() => webviewRuntimeService.reportLoaded(key, instance, true), [key, instance])
  useEffect(() => {
    if (!element || kind !== 'app') return
    void ipcApi.request('mini_app.runtime.set_visible', { appId: appId, visible }).catch(() => {})
  }, [appId, kind, element, visible])
  const reloadVisible = visible && poolVisible
  useEffect(() => {
    if (!element) return
    const report = () => {
      let webviewId: number
      try {
        webviewId = element.getWebContentsId()
      } catch {
        return
      }
      void ipcApi.request('webview.set_reload_visibility', { webviewId, visible: reloadVisible }).catch(() => {})
    }
    element.addEventListener('dom-ready', report)
    report()
    return () => {
      element.removeEventListener('dom-ready', report)
    }
  }, [element, reloadVisible])
  return (
    <div
      className={cn('absolute top-0 bottom-0 h-full', split ? 'w-1/2' : 'w-full', secondary ? 'left-1/2' : 'left-0')}
      style={{ display: visible ? 'block' : 'none' }}>
      <WebviewContainer
        appid={appId}
        url={source.src}
        kind={kind}
        onSetRefCallback={bind}
        onLoadedCallback={loaded}
        onFocusChange={onFocusChange}
      />
    </div>
  )
}

export default function MiniAppTabsPool() {
  useMiniAppRuntimeBinding()
  const { guests, splitOpen, splitMiniAppId, miniAppShow } = useMiniAppRuntime()
  const [focusedAppId, setFocusedAppId] = useState<string | null>(null)
  const handleFocus = useCallback((id: string, focused: boolean) => {
    setFocusedAppId((current) => (focused ? id : current === id ? null : current))
  }, [])
  useCommandContextKey(
    'webview.focused',
    guests.some(({ resource, app }) => resource.visible && app.appId === focusedAppId)
  )
  return (
    <div
      data-mini-app-tabs-pool
      aria-hidden={!miniAppShow}
      className="pointer-events-none absolute inset-x-0 top-8.75 bottom-0 z-[1] overflow-hidden rounded-b-md [&_webview]:pointer-events-auto"
      style={{ visibility: miniAppShow ? 'visible' : 'hidden' }}>
      {guests.map(({ resource, app }) => (
        <MiniAppGuest
          key={resource.instance}
          resource={resource}
          app={app}
          poolVisible={miniAppShow}
          secondary={app.appId === splitMiniAppId}
          split={splitOpen}
          onFocusChange={handleFocus}
        />
      ))}
    </div>
  )
}
