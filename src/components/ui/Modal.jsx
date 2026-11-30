import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useOverlayControls } from '../../hooks/useOverlayControls';
import { BOTANICAL_EASE } from '../shared/MotionPrimitives';

export default function Modal({
  isOpen,
  onClose,
  ariaLabel,
  children,
  maxWidthClass = 'max-w-[980px]',
}) {
  const panelRef = useRef(null);
  useOverlayControls(isOpen, onClose, panelRef);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
        >
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1E241E]/60"
            aria-hidden="true"
          />
          <motion.div
            key="modal-panel"
            ref={panelRef}
            tabIndex={-1}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: BOTANICAL_EASE }}
            className={`relative z-10 flex max-h-[95dvh] w-full flex-col overflow-hidden rounded-t-[16px] bg-[#FAF8F5] shadow-[0_28px_72px_rgba(30,36,30,0.28)] focus:outline-none sm:max-h-[90dvh] sm:rounded-[12px] ${maxWidthClass}`}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
