import AskAiButton from '@/components/chat/ask-ai-button';

export default function InfoDesk() {
  return (
    <article
      aria-labelledby="desk-title"
      className="flex min-w-0 flex-col gap-4 rounded-[26px] bg-desk p-5 text-desk-foreground sm:p-8"
    >
      <h3 id="desk-title" className="text-2xl font-extrabold">
        Information desk
      </h3>
      <p className="text-desk-foreground/80">
        Ask my portfolio anything. It answers from this site and my CV.
      </p>

      <div
        aria-label="Example question and answer"
        className="flex flex-col gap-2.5"
      >
        <p
          data-motion="bubble"
          className="max-w-[85%] self-end rounded-[20px] rounded-br-md bg-line-blue px-4 py-3 text-[15px] text-line-blue-foreground"
        >
          Why would Lamin fit a junior role?
        </p>
        <p
          data-motion="bubble"
          className="max-w-[92%] rounded-[20px] rounded-bl-md bg-desk-foreground/10 px-4 py-3 text-[15px]"
        >
          He has shipped a full-stack app that 65 real students use every week,
          from the database and its security rules to the interface.
        </p>
      </div>

      <div className="mt-auto pt-2">
        <AskAiButton className="bg-desk-foreground text-desk hover:bg-desk-foreground/85" />
      </div>
    </article>
  );
}
