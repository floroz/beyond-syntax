import type { ReactNode } from 'react'
import { Dialog, DialogBackdrop, DialogClose, DialogContent } from '@ui-sdk/react/dialog'
import { X } from 'lucide-react'
import './modal.css'

type ModalProps = {
  title: string
  children: ReactNode
  close: () => void
}

export function Modal({ children, title, close }: ModalProps) {
  return (
    <Dialog
      defaultOpen
      onOpenChangeComplete={(open) => {
        if (!open) close()
      }}
    >
      <DialogBackdrop className="ui-modal-backdrop" />
      <DialogContent inline className="ui-modal" aria-label={title}>
        <div className="dialog-inner">
          <DialogClose className="icon-btn close" aria-label="Close dialog">
            <X aria-hidden="true" />
          </DialogClose>
          {children}
        </div>
      </DialogContent>
    </Dialog>
  )
}
