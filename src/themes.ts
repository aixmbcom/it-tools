import type { GlobalThemeOverrides } from 'naive-ui';

export const lightThemeOverrides: GlobalThemeOverrides = {
  Menu: {
    itemHeight: '32px',
  },

  common:{primaryColor:'#0f766e',primaryColorHover:'#14b8a6',primaryColorPressed:'#115e59',primaryColorSuppl:'#f59e0b',borderRadius:'10px'},Layout: { color: '#f0fdfa', siderColor:'#ffffff' },Card:{borderRadius:'14px'},

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px' },
    },
  },
};

export const darkThemeOverrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#2dd4bfFF',
    primaryColorHover: '#5eead4FF',
    primaryColorPressed: '#14b8a6FF',
    primaryColorSuppl: '#5eead4FF',
  },

  Notification: {
    color: '#333333',
  },

  AutoComplete: {
    peers: {
      InternalSelectMenu: { height: '500px', color: '#1e1e1e' },
    },
  },

  Menu: {
    itemHeight: '32px',
  },

  Layout: {
    color: '#0b1220',
    siderColor: '#0f172a',
    siderBorderColor: 'transparent',
  },

  Card: {
    color: '#111827',
    borderColor: '#1f2937',
  },

  Table: {
    tdColor: '#232323',
    thColor: '#353535',
  },
};
