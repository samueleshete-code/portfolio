'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { ChevronRight, Save } from 'lucide-react';

export default function SettingsPage() {
  const { success } = useToast();
  const [settings, setSettings] = useState({
    companyName: 'Hemin Logistics',
    email: 'admin@hemin.com',
    phone: '+20-2-1234-5678',
    currency: 'USD',
    timezone: 'Africa/Cairo',
    dateFormat: 'DD/MM/YYYY',
    defaultLanguage: 'en',
    enableNotifications: true,
    enableEmailAlerts: true,
    autoArchiveAfterDays: 90,
  });

  const handleChange = (field: string, value: any) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    success('Settings saved successfully');
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Settings</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">System Settings</h1>
        <p className="text-gray-600">Configure system-wide settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">General Settings</h2>
          
          <Input
            label="Company Name"
            value={settings.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
          />
          
          <Input
            label="Email"
            type="email"
            value={settings.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          
          <Input
            label="Phone"
            value={settings.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>

        {/* Regional Settings */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">Regional Settings</h2>
          
          <Select
            label="Currency"
            options={[
              { label: 'USD - US Dollar', value: 'USD' },
              { label: 'EUR - Euro', value: 'EUR' },
              { label: 'GBP - British Pound', value: 'GBP' },
              { label: 'EGP - Egyptian Pound', value: 'EGP' },
            ]}
            value={settings.currency}
            onChange={(e) => handleChange('currency', e.target.value)}
          />
          
          <Select
            label="Timezone"
            options={[
              { label: 'Africa/Cairo', value: 'Africa/Cairo' },
              { label: 'Asia/Shanghai', value: 'Asia/Shanghai' },
              { label: 'Europe/London', value: 'Europe/London' },
              { label: 'America/New_York', value: 'America/New_York' },
            ]}
            value={settings.timezone}
            onChange={(e) => handleChange('timezone', e.target.value)}
          />
          
          <Select
            label="Date Format"
            options={[
              { label: 'DD/MM/YYYY', value: 'DD/MM/YYYY' },
              { label: 'MM/DD/YYYY', value: 'MM/DD/YYYY' },
              { label: 'YYYY-MM-DD', value: 'YYYY-MM-DD' },
            ]}
            value={settings.dateFormat}
            onChange={(e) => handleChange('dateFormat', e.target.value)}
          />
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">Notifications</h2>
          
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.enableNotifications}
              onChange={(e) => handleChange('enableNotifications', e.target.checked)}
              className="w-4 h-4 rounded border-gray-300"
            />
            <span className="text-gray-700">Enable In-App Notifications</span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.enableEmailAlerts}
              onChange={(e) => handleChange('enableEmailAlerts', e.target.checked)}
              className="w-4 h-4 rounded border-gray-300"
            />
            <span className="text-gray-700">Enable Email Alerts</span>
          </label>
        </div>

        {/* Data Settings */}
        <div className="bg-white rounded-lg shadow p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-900 border-b pb-4">Data Management</h2>
          
          <Input
            label="Auto-Archive After (days)"
            type="number"
            value={settings.autoArchiveAfterDays}
            onChange={(e) => handleChange('autoArchiveAfterDays', parseInt(e.target.value))}
          />
          
          <Select
            label="Default Language"
            options={[
              { label: 'English', value: 'en' },
              { label: 'Arabic', value: 'ar' },
              { label: 'Chinese', value: 'zh' },
            ]}
            value={settings.defaultLanguage}
            onChange={(e) => handleChange('defaultLanguage', e.target.value)}
          />
        </div>
      </div>

      <div className="flex justify-end gap-4">
        <Button variant="secondary">Cancel</Button>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
