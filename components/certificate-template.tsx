"use client"

import { forwardRef } from "react"

interface CertificateTemplateProps {
  studentName: string
  moduleName: string
  completedDate: string
  certificateId: string
  score?: number
}

export const CertificateTemplate = forwardRef<HTMLDivElement, CertificateTemplateProps>(
  ({ studentName, moduleName, completedDate, certificateId, score }, ref) => {
    return (
      <div
        ref={ref}
        className="w-full aspect-video bg-gradient-to-br from-primary/5 to-secondary/5 border-8 border-primary p-12 flex flex-col items-center justify-center text-center"
        style={{
          backgroundImage: "linear-gradient(135deg, rgba(66, 51, 255, 0.05) 0%, rgba(101, 180, 255, 0.05) 100%)",
        }}
      >
        {/* Decorative Elements */}
        <div className="absolute top-8 left-8 w-16 h-16 border-2 border-primary/30 rounded-full"></div>
        <div className="absolute bottom-8 right-8 w-16 h-16 border-2 border-secondary/30 rounded-full"></div>

        {/* Main Content */}
        <div className="relative z-10 space-y-6">
          <div className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">
            Certificate of Completion
          </div>

          <h1 className="text-5xl font-bold text-primary">{moduleName}</h1>

          <p className="text-lg text-foreground">
            This certifies that <span className="font-bold">{studentName}</span> has successfully completed the course
          </p>

          {score && (
            <div className="pt-4">
              <p className="text-2xl font-bold text-primary">Score: {score}%</p>
            </div>
          )}

          <div className="pt-8 space-y-2">
            <p className="text-sm text-muted-foreground">Completed: {completedDate}</p>
            <p className="text-sm text-muted-foreground">Certificate ID: {certificateId}</p>
          </div>
        </div>
      </div>
    )
  },
)

CertificateTemplate.displayName = "CertificateTemplate"
