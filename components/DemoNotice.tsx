import Image from 'next/image';

export function DemoNotice() {
  return (
    <div id="demo-notice-bar" className="demo-notice" role="note">
      <div className="demo-notice-inner">
        <Image
          src="/images/nk-logo.svg"
          alt="NK làm web"
          width={42}
          height={20}
          className="demo-notice-logo"
          referrerPolicy="no-referrer"
          unoptimized
        />
        <p>
          Đây là trang web mẫu — nội dung không có thực và là sản phẩm của{' '}
          <strong>
            <a
              href="https://nklamweb.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/60 underline-offset-2 transition-colors hover:decoration-white"
            >
              NK làm web
            </a>
          </strong>
          .
        </p>
      </div>
    </div>
  );
}
