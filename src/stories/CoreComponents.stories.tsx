import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"
import { SimplePagination } from "../components/molecules/pagination"
import {
  AuthLayout,
  DashboardPage,
  DetailPage,
  ListPage,
} from "../components/templates/page-templates"
import { MoonWitnessBrand, MoonWitnessMark } from "../components/brand"
import { DomainRecordSummary } from "../components/domain-record-summary"
import { ObservatoryFooter } from "../components/observatory-footer"
import { WebStats, type WebStatsData } from "../components/web-stats"
import { WorkflowStrip } from "../components/workflow-strip"
import { Button } from "../components/ui/button"

const sampleStats: WebStatsData = {
  type: "web-stats",
  domain: "moonwitness.biz.id",
  period: "24h",
  updated_at: "2026-12-24T00:00:00Z",
  status: "operational",
  live_probe: {
    reachable: true,
    target_url: "https://moonwitness.biz.id",
    response_time_ms: 42,
    http_status: 200,
    edge_datacenter: "SIN",
    protocol: "HTTP/2",
  },
  traffic_overview: {
    pageviews_24h: 1240,
    unique_visitors_24h: 318,
    realtime_active_visitors_5m: 9,
    avg_pages_per_session: 3.9,
    bounce_rate_percent: 28,
    visitor_types: { new_visitors: 210, returning_visitors: 108 },
  },
  charts: {
    hourly_24h: Array.from({ length: 12 }, (_, index) => ({
      timestamp: `2026-12-24T${String(index * 2).padStart(2, "0")}:00:00Z`,
      hour: `${String(index * 2).padStart(2, "0")}:00`,
      pageviews: (index + 1) * 10,
      visitors: index + 4,
    })),
  },
  top_pages: [
    { path: "/cases/jerusalem-70", views: 410, percentage: 33 },
    { path: "/domains/law", views: 295, percentage: 24 },
  ],
  client_environment: {
    devices: [{ device: "Desktop", count: 220, percentage: 69 }],
    top_browsers: [{ browser: "Chrome", count: 190, percentage: 60 }],
    operating_systems: [{ os: "Windows", count: 140, percentage: 44 }],
  },
}

const meta = {
  title: "Foundations/Uncovered Core Components",
  component: SimplePagination,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof SimplePagination>

export default meta
type Story = StoryObj<typeof meta>

function PaginationDemo() {
  const [page, setPage] = useState(2)
  return <SimplePagination page={page} pages={5} onPageChange={setPage} />
}

export const Pagination: Story = {
  render: () => <PaginationDemo />,
}

export const BrandIdentity: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <MoonWitnessMark className="size-12" />
      <MoonWitnessBrand />
      <MoonWitnessBrand ecosystem subtitle="Traceable cross-domain research" />
      <MoonWitnessBrand compact />
    </div>
  ),
}

export const DomainSummary: Story = {
  render: () => (
    <DomainRecordSummary
      className="grid gap-3 md:grid-cols-2"
      records={[
        {
          domain: "EVENT",
          recordId: "EVT-JERUSALEM-SECOND-TEMPLE-DESTRUCTION-70",
          title: "Destruction of the Second Temple",
          status: "attested",
          href: "#event",
        },
        {
          domain: "TEXT",
          recordId: "mw:passage:sblgnt:v1-2:mark:13:2",
          title: "Mark 13:2 passage attestation",
          status: "verified",
        },
      ]}
    />
  ),
}

export const MethodWorkflowStrip: Story = {
  render: () => <WorkflowStrip />,
}

export const TemplatesAuth: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <AuthLayout
      logo={<MoonWitnessMark className="size-10" />}
      title="Sign in"
      description="Access MoonWitness research tools."
      footer="Audit-logged workspace session"
    >
      <div className="rounded-lg border border-border bg-card p-6">
        <Button className="w-full">Continue</Button>
      </div>
    </AuthLayout>
  ),
}

export const TemplatesPages: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <div className="flex flex-col gap-8">
      <ListPage title="Cases" description="Canonical multi-domain dossiers" actions={<Button>New case</Button>}>
        <p className="text-sm text-muted-foreground">List content slot</p>
      </ListPage>
      <DetailPage title="Jerusalem 70 CE" description="Cross-domain case dossier" footer={<span className="text-xs text-muted-foreground">Provenance locked</span>}>
        <p className="text-sm text-muted-foreground">Detail content slot</p>
      </DetailPage>
      <DashboardPage title="Observatory Overview" description="Operational summary">
        <p className="text-sm text-muted-foreground">Dashboard widgets slot</p>
      </DashboardPage>
    </div>
  ),
}

export const FooterWithoutLiveFetch: Story = {
  parameters: { layout: "fullscreen" },
  render: () => (
    <ObservatoryFooter
      domain="example.moonwitness.local"
      showStats
      customStats={
        <div className="rounded border border-border bg-panel p-4 text-xs text-muted-foreground">
          Sample telemetry slot ({sampleStats.traffic_overview.unique_visitors_24h} visitors / 24h)
        </div>
      }
    />
  ),
}

export const FooterCompact: Story = {
  parameters: { layout: "fullscreen" },
  render: () => <ObservatoryFooter domain="example.moonwitness.local" showStats={false} />,
}

function MockedWebStatsDemo({ variant }: { variant: "detailed" | "compact" }) {
  const originalFetch = globalThis.fetch
  const mockApiHost = "https://mock.moonwitness.local"
  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url
    if (url.startsWith(mockApiHost)) {
      return new Response(JSON.stringify(sampleStats), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    }
    return originalFetch(input, init)
  }
  return <WebStats domain="moonwitness.biz.id" apiHost={mockApiHost} autoTrack={false} variant={variant} />
}

export const WebStatsMocked: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <MockedWebStatsDemo variant="compact" />
      <MockedWebStatsDemo variant="detailed" />
    </div>
  ),
}
