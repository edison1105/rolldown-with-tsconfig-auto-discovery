declare const __DEV__: boolean

export const EMPTY_OBJ: Record<string, any> = __DEV__ ? Object.freeze({}) : {}

export function createApp(component: any) {
  if (__DEV__) {
    console.warn('dev only')
  }
  return { component, config: EMPTY_OBJ }
}
