'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getStoreCustomizationSetting } from '@services/SettingServices'

const SettingContext = createContext(null)

export function useSetting() {
  return useContext(SettingContext)
}

export function SettingProvider({
  initialStoreSetting,
  initialGlobalSetting,
  initialCustomizationSetting,
  initialLang = 'th',
  children,
}) {
  const [storeSetting, setStoreSetting] = useState(initialStoreSetting)
  const [globalSetting, setGlobalSetting] = useState(initialGlobalSetting)
  const [storeCustomization, setStoreCustomization] = useState(initialCustomizationSetting)
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    setStoreSetting(initialStoreSetting)
  }, [initialStoreSetting])

  useEffect(() => {
    setGlobalSetting(initialGlobalSetting)
  }, [initialGlobalSetting])

  useEffect(() => {
    setStoreCustomization(initialCustomizationSetting)
  }, [initialCustomizationSetting])

  useEffect(() => {
    setLang(initialLang)
  }, [initialLang])

  const refreshSettings = useCallback(async () => {
    try {
      const res = await getStoreCustomizationSetting()

      setStoreCustomization(res?.storeCustomization ?? res)
    } catch (err) {
      console.error('refreshSettings error:', err)
    }
  }, [])

  const resetSettings = useCallback(() => {
    setStoreSetting(initialStoreSetting)
    setGlobalSetting(initialGlobalSetting)
    setStoreCustomization(initialCustomizationSetting)
  }, [initialStoreSetting, initialGlobalSetting, initialCustomizationSetting])

  return (
    <SettingContext.Provider
      value={{
        lang,
        setLang,
        globalSetting,
        setGlobalSetting,
        storeSetting,
        setStoreSetting,
        storeCustomization,
        setStoreCustomization,

        //new
        refreshSettings,
        resetSettings,
      }}
    >
      {children}
    </SettingContext.Provider>
  )
}
