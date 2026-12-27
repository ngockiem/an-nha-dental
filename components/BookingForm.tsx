'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINICS } from '@/data/clinics';
import { BOOKING_SERVICES, BOOKING_TIME_SLOTS } from '@/data/services';
import { cn, isValidVietnamPhone } from '@/lib/utils';
import { CustomSelect } from './CustomSelect';

interface BookingFormProps {
  formId: string;
  headingTag?: 'h2' | 'h3';
  preselectedService?: string | null;
  showTitle?: boolean;
  onServiceChange?: (service: string) => void;
}

const BRANCH_OPTIONS = CLINICS.map((c) => ({
  value: c.id,
  label: c.name,
}));

export function BookingForm({
  formId,
  headingTag = 'h3',
  preselectedService,
  showTitle = false,
}: BookingFormProps) {
  const [selectedService, setSelectedService] = useState<string>(BOOKING_SERVICES[0]);
  const [branchId, setBranchId] = useState<string>(CLINICS[0].id);
  const [date, setDate] = useState<string>('2026-12-02');
  const [timeSlot, setTimeSlot] = useState<string>('10:00');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [errorField, setErrorField] = useState<'name' | 'phone' | null>(null);
  const [feedback, setFeedback] = useState<{
    name: string;
    phone: string;
    service: string;
    time: string;
    date: string;
    branch: string;
  } | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    const match = BOOKING_SERVICES.find(
      (s) => s.toLowerCase() === preselectedService.toLowerCase()
    );
    if (match) {
      setSelectedService(match);
    }
  }, [preselectedService]);

  const StepHeading = headingTag;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setErrorField(null);
    setFeedback(null);

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setErrorField('name');
      setError('Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự).');
      return;
    }

    if (!isValidVietnamPhone(cleanPhone)) {
      setErrorField('phone');
      setError('Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0909 123 456).');
      return;
    }

    const branchLabel =
      BRANCH_OPTIONS.find((b) => b.value === branchId)?.label ?? CLINICS[0].name;

    setFeedback({
      name: cleanName,
      phone: cleanPhone,
      service: selectedService,
      time: timeSlot,
      date,
      branch: branchLabel,
    });
  }

  return (
    <div>
      {showTitle && (
        <>
          <h2 className="text-balance font-headline text-headline-md text-light-on-surface">
            Đặt lịch khám &amp; Tư vấn 1:1
          </h2>
          <p className="mt-2 text-pretty font-body text-body-md text-light-on-surface-variant">
            Đặt hẹn trước giúp bạn được ưu tiên khung giờ riêng với bác sĩ chuyên khoa và miễn phí
            chụp phim CT 3D lần đầu.
          </p>
        </>
      )}

      <form
        id={formId}
        noValidate
        onSubmit={handleSubmit}
        className={cn('flex flex-col', showTitle ? 'mt-6 gap-6' : 'gap-8')}
      >
        {/* Step 1: Select Service */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-champagne-gold bg-champagne-gold-soft font-headline text-label-md tabular-nums text-light-primary">
              1
            </span>
            <StepHeading className="font-headline text-title-lg text-light-on-surface">
              Chọn dịch vụ cần tư vấn
            </StepHeading>
          </div>
          <div className="flex flex-wrap gap-2.5" role="group" aria-label="Chọn dịch vụ">
            {BOOKING_SERVICES.map((svc) => {
              const active = selectedService === svc;
              return (
                <button
                  key={svc}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedService(svc)}
                  className={cn(
                    'rounded-full px-4 py-2 font-label text-label-md transition-colors duration-state-change',
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-light-primary'
                  )}
                >
                  {svc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Branch & Time */}
        <div className="flex flex-col gap-4 border-t border-light-outline-variant pt-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-champagne-gold bg-champagne-gold-soft font-headline text-label-md tabular-nums text-light-primary">
              2
            </span>
            <StepHeading className="font-headline text-title-lg text-light-on-surface">
              Chọn cơ sở &amp; Thời gian
            </StepHeading>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor={`${formId}-branch`}
                className="font-label text-label-md text-light-on-surface"
              >
                Cơ sở phòng khám
              </label>
              <CustomSelect
                id={`${formId}-branch`}
                value={branchId}
                options={BRANCH_OPTIONS}
                onChange={setBranchId}
                ariaLabel="Cơ sở phòng khám"
              />
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Ngày khám mong muốn
              </span>
              <input
                type="date"
                id={`${formId}-date`}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant bg-surface-card px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary-container"
              />
            </label>
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md text-light-on-surface">
              Khung giờ ưu tiên
            </span>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Chọn khung giờ">
              {BOOKING_TIME_SLOTS.map((slot) => {
                const active = timeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTimeSlot(slot)}
                    className={cn(
                      'rounded-full px-4 py-2 font-label text-label-md tabular-nums transition-colors duration-state-change',
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'border border-light-outline-variant bg-surface-card text-light-on-surface-variant hover:border-light-primary'
                    )}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Step 3: Contact Info */}
        <div className="flex flex-col gap-4 border-t border-light-outline-variant pt-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-champagne-gold bg-champagne-gold-soft font-headline text-label-md tabular-nums text-light-primary">
              3
            </span>
            <StepHeading className="font-headline text-title-lg text-light-on-surface">
              Thông tin liên hệ của bạn
            </StepHeading>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">Họ và tên</span>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errorField === 'name') {
                    setError('');
                    setErrorField(null);
                  }
                }}
                placeholder="Nguyễn Minh Anh"
                className={cn(
                  'w-full rounded-md border bg-surface-card px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary-container',
                  errorField === 'name'
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-light-outline-variant focus:border-light-primary'
                )}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Số điện thoại / Zalo
              </span>
              <input
                type="tel"
                required
                inputMode="numeric"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errorField === 'phone') {
                    setError('');
                    setErrorField(null);
                  }
                }}
                placeholder="0909 123 456"
                className={cn(
                  'w-full rounded-md border bg-surface-card px-4 py-3 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary-container',
                  errorField === 'phone'
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-light-outline-variant focus:border-light-primary'
                )}
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Ghi chú tình trạng răng (tùy chọn)
            </span>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Em muốn kiểm tra răng khôn mọc lệch hoặc tư vấn niềng răng trong suốt..."
              className="w-full rounded-md border border-light-outline-variant bg-surface-card px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary-container"
            />
          </label>
        </div>

        {/* Submit */}
        <div className="flex flex-col items-center gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-light-secondary px-7 py-4 font-label text-label-lg text-light-on-primary shadow-sm transition-colors duration-state-change hover:bg-light-primary"
          >
            <span>Hoàn tất Đặt lịch Hẹn</span>
            <CheckCircle2 className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>

          <AnimatePresence>
            {error && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-center font-body text-body-sm text-red-700"
              >
                {error}
              </motion.p>
            )}
            {feedback && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="w-full rounded-lg border border-success/30 bg-surface-mint px-4 py-3 text-center font-body text-body-sm text-success"
              >
                Đã tiếp nhận lịch hẹn cho <strong>{feedback.name}</strong> ({feedback.phone}) — Dịch
                vụ: <strong>{feedback.service}</strong> lúc <strong>{feedback.time}</strong> ngày{' '}
                <strong>{feedback.date}</strong> tại {feedback.branch}. Trợ lý bác sĩ sẽ liên hệ
                xác nhận trong ít phút.
              </motion.p>
            )}
          </AnimatePresence>

          <p className="text-center font-body text-body-sm text-light-on-surface-variant">
            Trợ lý bác sĩ sẽ xác nhận lịch qua Zalo/Điện thoại trong vòng 15 phút.
          </p>
        </div>
      </form>
    </div>
  );
}
