type Service = {
  title: string;
  description: string;
  icon: string;
};

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-8 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-amber-300/30 hover:bg-slate-900">
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-amber-300/10 text-3xl">
        {service.icon}
      </div>
      <h3 className="text-xl font-semibold text-white">{service.title}</h3>
      <p className="mt-4 text-slate-300">{service.description}</p>
    </article>
  );
}
