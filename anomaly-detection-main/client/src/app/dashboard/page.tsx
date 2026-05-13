'use client'

import { useCallback, useMemo, useState } from 'react'
import { Database, Sparkles } from 'lucide-react'

import StatSection from '@/components/StatSection'
import BuildingGrid from '@/components/BuildingGrid'
import SystemCard from '@/components/SystemCard'
import AlertModal from '@/components/AlertModal'
import ActionLogDrawer from '@/components/ActionLogDrawer'

import { MOCK_BUILDINGS, INITIAL_ALERT_LOG, getTimeLag } from '@/lib/mockData'
import { buildAlertLog } from '@/lib/actionLog'

import type {
  AlertAction,
  AlertLog,
  Building,
  ChillerSystem,
  ChillerParam,
} from '@/types'

export default function Dashboard() {
  const [activeBuildingId, setActiveBuildingId] = useState<number>(6)
  const [alertLog, setAlertLog] = useState<AlertLog[]>(INITIAL_ALERT_LOG)
  const [modalChiller, setModalChiller] = useState<ChillerSystem | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const activeBuilding = useMemo(
    () => MOCK_BUILDINGS.find((b) => b.id === activeBuildingId) ?? MOCK_BUILDINGS[0],
    [activeBuildingId]
  )

  const lag = getTimeLag(activeBuilding.systems[0]?.lastUpdated ?? new Date().toISOString())

  const handleBuildingClick = useCallback((building: Building) => {
    if (!building.hasData) return
    setActiveBuildingId(building.id)
  }, [])

  const openIssueModal = useCallback((chiller: ChillerSystem) => {
    setModalChiller(chiller)
    setModalOpen(true)
  }, [])

  const openParamModal = useCallback((chiller: ChillerSystem, _param: ChillerParam) => {
    setModalChiller(chiller)
    setModalOpen(true)
  }, [])

  const handleAction = useCallback(
    (chiller: ChillerSystem, parameter: ChillerParam, action: AlertAction) => {
      const log = buildAlertLog({
        user: 'Engineer A',
        chiller,
        parameter,
        action,
      })

      setAlertLog((prev) => [...prev, log])
      setModalOpen(false)
      setModalChiller(null)
    },
    []
  )

  const closeModal = useCallback(() => {
    setModalOpen(false)
    setModalChiller(null)
  }, [])

  return (
    <main className="min-h-screen bg-base-200">
      <div className="mx-auto max-w-7xl px-6 py-8 space-y-8">
        <header className="rounded-[2rem] border border-base-200 bg-base-100 p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">Layer 4</p>
              <h1 className="text-3xl font-semibold text-base-content">Chiller Optimization Dashboard</h1>
              <p className="mt-2 text-base-content/70">Seagate Korat Facility — Building {activeBuilding.id}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm text-base-content/70">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-teal-700 ring-1 ring-teal-200">
                <Sparkles className="h-4 w-4" /> Live operations
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-base-200 px-3 py-1 text-base-content/80">
                <Database className="h-4 w-4" /> Mock telemetry feed
              </span>
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6">
            <BuildingGrid buildings={MOCK_BUILDINGS} onCardClick={handleBuildingClick} />

            <StatSection buildings={MOCK_BUILDINGS} activeBuildingId={activeBuilding.id} lag={lag} />

            <div className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
              {activeBuilding.systems.map((system) => (
                <SystemCard
                  key={system.id}
                  system={system}
                  onParameterClick={openParamModal}
                  onOpenIssueModal={openIssueModal}
                />
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-[2rem] border border-base-200 bg-base-100 p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">Layer 3</p>
                  <h2 className="text-xl font-semibold text-base-content">Telemetry & latency</h2>
                </div>
                <Database className="h-5 w-5 text-cyan-500" />
              </div>
              <div className="mt-6 space-y-3 text-sm leading-6 text-base-content/70">
                <p>Simulated WebSocket feed updates every 6 seconds, and data lag refreshes toward fresh state when the page is active.</p>
                <p>The dashboard is designed for rapid root cause analysis and operational handoff.</p>
              </div>
            </div>

            <ActionLogDrawer logs={alertLog} />
          </aside>
        </div>

        <AlertModal
          open={modalOpen}
          chiller={modalChiller}
          onClose={closeModal}
          onAction={handleAction}
        />
      </div>
    </main>
  )
}
