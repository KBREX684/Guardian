"use client"

import type { VulnerabilityProfile } from "@/types/profile"
import type { PersonalRisk } from "@/types/risk"
import { Shield, Phone, Printer, Share2 } from "lucide-react"
import React, { useState } from "react"

interface SafetyCardProps {
  profile: VulnerabilityProfile
  risk: PersonalRisk
}

function SafetyCardInner({ profile, risk }: SafetyCardProps) {
  const [contacts, setContacts] = useState<string[]>([""])
  const handlePrint = () => window.print()

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "My Guardian Safety Card",
        text: `My personal risk level: ${risk.level}. Top action: ${risk.actions[0]?.text ?? "Stay safe"}`,
      })
    }
  }

  const addContact = () => setContacts((c) => [...c, ""])
  const updateContact = (i: number, val: string) => {
    const next = [...contacts]
    next[i] = val
    setContacts(next)
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-surface-card overflow-hidden print:border-none print:shadow-none">
        <div
          className={`px-6 py-5 ${
            risk.level === "EXTREME"
              ? "bg-risk-extreme/20"
              : risk.level === "HIGH"
                ? "bg-risk-high/20"
                : risk.level === "MODERATE"
                  ? "bg-risk-moderate/20"
                  : "bg-risk-low/20"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <Shield className="h-5 w-5 text-white" aria-hidden="true" />
            <h2 className="text-lg font-bold text-white">Guardian Safety Card</h2>
          </div>
          <p className="text-sm text-slate-300">
            Generated {new Date(profile.createdAt).toLocaleDateString()}
          </p>
        </div>

        <div className="px-6 py-4 border-b border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Personal Risk Level</span>
            <span
              className={`rounded-full px-3 py-1 text-sm font-bold ${
                risk.level === "EXTREME"
                  ? "bg-risk-extreme/20 text-risk-extreme"
                  : risk.level === "HIGH"
                    ? "bg-risk-high/20 text-risk-high"
                    : risk.level === "MODERATE"
                      ? "bg-risk-moderate/20 text-risk-moderate"
                      : "bg-risk-low/20 text-risk-low"
              }`}
            >
              {risk.level} ({risk.dangerScore.toFixed(1)}/10)
            </span>
          </div>
        </div>

        {profile.criticalTags.length > 0 && (
          <div className="px-6 py-3 border-b border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {profile.criticalTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="px-6 py-4">
          <h3 className="mb-3 text-sm font-semibold text-white">Top Actions</h3>
          <div className="space-y-2">
            {risk.actions.slice(0, 5).map((action, i) => (
              <div key={action.id} className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-400">
                  {i + 1}
                </span>
                <p className="text-sm text-slate-300">{action.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-800 no-print">
          <h3 className="mb-2 text-sm font-semibold text-white">Emergency Contacts</h3>
          <div className="space-y-2">
            {contacts.map((c, i) => (
              <input
                key={i}
                type="text"
                value={c}
                onChange={(e) => updateContact(i, e.target.value)}
                placeholder={`Contact ${i + 1} name / phone`}
                className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none focus:border-brand"
                aria-label={`Emergency contact ${i + 1}`}
              />
            ))}
            <button
              onClick={addContact}
              className="text-xs text-brand-light hover:underline"
            >
              + Add contact
            </button>
          </div>
        </div>

        <div className="mx-6 mb-4 rounded-xl border border-slate-800 bg-slate-900/50 p-3">
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-risk-extreme" aria-hidden="true" />
            <p className="text-xs text-slate-400">
              In immediate danger? Call your local emergency number.
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3 no-print">
        <button
          onClick={handlePrint}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-surface-card px-4 py-3 text-sm text-slate-300 transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print
        </button>
        <button
          onClick={handleShare}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light"
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          Share
        </button>
      </div>
    </div>
  )
}

export const SafetyCard = React.memo(SafetyCardInner)
