document.addEventListener('DOMContentLoaded', () => {
  PV.router.register('dashboard', el => PV.modules.dashboard.render(el));
  PV.router.register('items', el => PV.modules.items.render(el));
  PV.router.register('logs', el => PV.modules.logs.render(el));
  PV.router.register('settings', el => PV.modules.settings.render(el));
  PV.app.init();
});
