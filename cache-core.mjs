// منطق الكاش الصرف (بلا DOM ولا Firebase) ليُختبر بمعزل.
// الكتالوج المحفوظ محلياً صالح فقط إذا طابق إصداره إصدار الخادم (settings/store.catalogVersion).
// لا يعتمد على مؤقت زمني: التحديث يظهر فور تعديل الإدارة، والإصدار لا يتغير إلا عند تعديل فعلي.
export function catalogCacheUsable(cached, serverVersion) {
  return !!cached
    && Array.isArray(cached.c) && cached.c.length > 0
    && serverVersion !== undefined && serverVersion !== null
    && cached.v === serverVersion;
}
