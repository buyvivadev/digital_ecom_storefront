import { getGlobalSetting } from '@services/SettingServices'

// Shop name = "Company Name" in the admin Global Setting (then Shop Name, then "Shop")
export const shopNameFrom = (globalSetting) =>
  globalSetting?.company_name || globalSetting?.shop_name || 'Shop'

// for server components / generateMetadata
export const getShopName = async () => {
  const { globalSetting } = await getGlobalSetting()
  return shopNameFrom(globalSetting)
}
