"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { CreditCard, ExternalLink, Mail, MapPin, MessageCircle, Music2, Phone, Save, Settings, Truck } from "lucide-react";
import { paymentMethods, siteConfig } from "@/constants/site";
import { fetchSiteSettings, updateAdminSiteSettings } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/state";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchSiteSettings();
        if (active) setSettings(data);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load settings.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSettings();

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const updated = await updateAdminSiteSettings({
        site_name: String(formData.get("site_name") ?? ""),
        slogan: String(formData.get("slogan") ?? ""),
        city: String(formData.get("city") ?? ""),
        country: String(formData.get("country") ?? ""),
        location: String(formData.get("location") ?? ""),
        shipping_coverage: String(formData.get("shipping_coverage") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? ""),
        whatsapp_number: String(formData.get("whatsapp_number") ?? ""),
        business_hours: String(formData.get("business_hours") ?? ""),
        tiktok_url: String(formData.get("tiktok_url") ?? ""),
        google_maps_url: String(formData.get("google_maps_url") ?? ""),
        delivery_information: String(formData.get("delivery_information") ?? ""),
      });
      setSettings(updated);
      setNotice("Settings saved.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save settings.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="gold">Settings</Badge>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Store settings
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Business profile fields for contact details, payments, Malaysia-wide shipping, and social links.
        </p>
      </div>

      {error ? <ErrorState message={error} /> : null}
      {notice ? <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm font-medium text-emerald-100">{notice}</div> : null}

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6">
          <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-[32px] border border-[#c9a14a]/30 bg-black">
            <Image alt="WA Spare Parts logo" className="object-cover" fill sizes="176px" src="/images/wa-spare-parts-logo.jpeg" />
          </div>
          <div className="mt-6 text-center">
            <h3 className="text-xl font-semibold text-white">{siteConfig.name}</h3>
            <p className="mt-2 text-sm text-[#f4d98b]">{siteConfig.slogan}</p>
          </div>
          <div className="mt-6 space-y-3">
            {paymentMethods.map((method) => (
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-4" key={method}>
                <CreditCard className="h-5 w-5 text-[#c9a14a]" />
                <span className="text-sm font-semibold text-slate-100">{method}</span>
              </div>
            ))}
          </div>
        </section>

        <form className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6" key={JSON.stringify(settings)} onSubmit={handleSubmit}>
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
              <Settings className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">Business profile UI</h3>
              <p className="text-sm text-slate-500">{loading ? "Loading settings..." : "Saved through backend settings table"}</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field defaultValue={settings.site_name ?? siteConfig.name} label="Business name" name="site_name" placeholder={siteConfig.name} />
            <Field defaultValue={settings.slogan ?? siteConfig.slogan} label="Slogan" name="slogan" placeholder={siteConfig.slogan} />
            <Field defaultValue={settings.city ?? siteConfig.city} icon={<MapPin className="h-4 w-4" />} label="City" name="city" placeholder={siteConfig.city} />
            <Field defaultValue={settings.country ?? siteConfig.country} icon={<MapPin className="h-4 w-4" />} label="Country" name="country" placeholder={siteConfig.country} />
            <Field defaultValue={settings.location ?? siteConfig.location} icon={<MapPin className="h-4 w-4" />} label="Location" name="location" placeholder={siteConfig.location} />
            <Field defaultValue={settings.shipping_coverage ?? siteConfig.shippingCoverage} icon={<Truck className="h-4 w-4" />} label="Shipping coverage" name="shipping_coverage" placeholder={siteConfig.shippingCoverage} />
            <Field defaultValue={settings.phone ?? siteConfig.phone} icon={<Phone className="h-4 w-4" />} label="Phone" name="phone" placeholder={siteConfig.phone} />
            <Field defaultValue={settings.email ?? siteConfig.email} icon={<Mail className="h-4 w-4" />} label="Admin email" name="email" placeholder={siteConfig.email} />
            <Field defaultValue={settings.whatsapp_number ?? siteConfig.whatsappNumber} icon={<MessageCircle className="h-4 w-4" />} label="WhatsApp number" name="whatsapp_number" placeholder={siteConfig.whatsappNumber} />
            <Field defaultValue={settings.business_hours ?? siteConfig.businessHours} label="Business hours" name="business_hours" placeholder={siteConfig.businessHours} />
            <Field defaultValue={settings.tiktok_url ?? siteConfig.socials.tiktok} icon={<Music2 className="h-4 w-4" />} label="TikTok URL" name="tiktok_url" placeholder={siteConfig.socials.tiktok} />
            <Field defaultValue={settings.google_maps_url ?? siteConfig.googleMapsUrl} icon={<ExternalLink className="h-4 w-4" />} label="Google Maps URL" name="google_maps_url" placeholder={siteConfig.googleMapsUrl} />
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-medium text-slate-300">Shipping information</span>
            <textarea className="min-h-28 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none" defaultValue={settings.delivery_information ?? `Shipping is available across ${siteConfig.country}. Final delivery cost and timing are confirmed before payment.`} name="delivery_information" placeholder={`Shipping is available across ${siteConfig.country}.`} />
          </label>
          <div className="mt-5 flex justify-end">
            <Button disabled={saving} type="submit">
              <Save className="h-4 w-4" />
              {saving ? "Saving..." : "Save settings"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  placeholder,
  icon,
  name,
  defaultValue,
}: {
  label: string;
  placeholder: string;
  icon?: ReactNode;
  name: string;
  defaultValue?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      <span className="relative block">
        {icon ? <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">{icon}</span> : null}
        <input
          className={icon ? "h-12 w-full rounded-2xl border border-white/10 bg-black/25 pl-11 pr-4 text-sm text-white outline-none" : "h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none"}
          defaultValue={defaultValue}
          name={name}
          placeholder={placeholder}
        />
      </span>
    </label>
  );
}
