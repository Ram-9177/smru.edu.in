import Link from "next/link";
import { FaDownload, FaEye, FaPhoneAlt, FaShieldAlt } from "@/components/icons";
import UniversitySectionHeader from "@/components/UniversitySectionHeader";
import { NMCC_DUTIES, NMCC_HELPLINES, NMCC_MEMBERS, NMCC_ORDER, NMCC_TENURE } from "@/data/nasha-mukt-campus";
import { formatFileSize } from "@/data/ugc-proforma";
import { SITE_CONTACT } from "@/lib/shared/site-constants";

const fileNote = `${NMCC_ORDER.pages} pages · PDF, ${formatFileSize(NMCC_ORDER.bytes)}`;

function OrderButtons() {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <a
        href={NMCC_ORDER.href}
        download
        aria-label={`Download the office order (${fileNote})`}
        className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#0d315c] text-white text-sm font-black uppercase tracking-wider cut-corner-badge hover:bg-[#017a55] transition-colors"
      >
        <FaDownload className="shrink-0" aria-hidden="true" /> Download order
      </a>
      <a
        href={NMCC_ORDER.href}
        target="_blank"
        rel="noopener"
        aria-label="View the office order (PDF, opens in a new tab)"
        className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-white text-[#0d315c] text-sm font-black uppercase tracking-wider border border-[#0d315c]/20 cut-corner-badge hover:border-[#019e6e] hover:text-[#017a55] transition-colors"
      >
        <FaEye className="shrink-0" aria-hidden="true" /> View order
      </a>
    </div>
  );
}

export default function NashaMuktCampus() {
  const ledger = [
    { label: "Order no.", value: NMCC_ORDER.reference },
    { label: "Dated", value: NMCC_ORDER.date },
    { label: "Issued by", value: NMCC_ORDER.issuedBy },
  ];

  return (
    <div className="min-h-screen bg-[#f8fbff] selection:bg-[#019e6e] selection:text-white">
      <section className="bg-white pt-12 pb-14 md:pt-20 md:pb-16">
        <div className="smru-container grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-10 lg:gap-16 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="mb-6 text-xs font-bold text-slate-500">
              <Link href="/" className="hover:text-[#017a55]">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href="/mandatory-disclosure" className="hover:text-[#017a55]">Mandatory Disclosure</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-[#0d315c]">Nasha Mukt Campus</span>
            </nav>
            <h1 className="smru-h1 mb-5">
              Nasha Mukt <span className="text-[#019e6e]">Campus Committee</span>
            </h1>
            <div className="w-20 h-1.5 bg-[#ffaf3a] cut-corner-underline mb-6" />
            <p className="max-w-2xl text-slate-600 font-medium text-lg leading-relaxed mb-8">
              St. Mary&apos;s University (SMRU) has constituted a Nasha Mukt (Drug-Free) Campus Committee under the UGC
              Comprehensive Framework for Drug-Free Higher Educational Institutions. It works to prevent substance use,
              keep a 500-metre drug-free zone around the campus and offer confidential support without stigma.
            </p>
            <OrderButtons />
            <p className="mt-3 text-xs font-semibold text-slate-500">Signed office order · {fileNote}</p>
          </div>
          <dl className="bg-[#f8fbff] border border-[#d8e8fb] cut-corner-panel divide-y divide-[#d8e8fb]">
            {ledger.map((item) => (
              <div key={item.label} className="px-6 py-5">
                <dt className="text-xs font-bold text-slate-500 mb-1">{item.label}</dt>
                <dd className="text-sm font-bold text-[#0d315c] leading-snug break-words">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="helplines" className="bg-[#0d315c] text-white py-12 scroll-mt-24">
        <div className="smru-container">
          <h2 className="text-2xl font-black mb-2">Need help? Call a national helpline</h2>
          <p className="text-white/80 font-medium mb-6">For yourself, a friend or a family member.</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {NMCC_HELPLINES.map((line) => (
              <li key={line.tel}>
                <a href={`tel:${line.tel}`} className="block h-full p-5 bg-white/10 border border-white/20 cut-corner-panel hover:bg-white/20 transition-colors">
                  <span className="flex items-center gap-3 text-2xl font-black text-[#ffaf3a] whitespace-nowrap">
                    <FaPhoneAlt size={16} aria-hidden="true" /> {line.number}
                  </span>
                  <span className="mt-2 block text-sm font-semibold">{line.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="committee" className="smru-section bg-white border-b border-[#d8e8fb] scroll-mt-24">
        <div className="smru-container">
          <UniversitySectionHeader title="Committee members" align="left" className="mb-8" />
          <table className="w-full text-left text-sm border border-[#d8e8fb]">
            <caption className="sr-only">Members of the Nasha Mukt Campus Committee</caption>
            <thead className="bg-[#0d315c] text-white">
              <tr>
                <th scope="col" className="hidden sm:table-cell px-5 py-4 font-black w-16">No.</th>
                <th scope="col" className="px-4 sm:px-5 py-4 font-black">Name</th>
                <th scope="col" className="hidden md:table-cell px-5 py-4 font-black">Represents</th>
                <th scope="col" className="px-4 sm:px-5 py-4 font-black">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d8e8fb]">
              {NMCC_MEMBERS.map((member) => (
                <tr key={member.no} className={member.role === "Nodal Officer" ? "bg-[#eaf7f2]" : "bg-white"}>
                  <td className="hidden sm:table-cell px-5 py-4 font-semibold text-slate-500">{member.no}</td>
                  <th scope="row" className="px-4 sm:px-5 py-4 font-bold text-[#0d315c]">
                    {member.name}
                    {member.position && <span className="block font-medium text-slate-600">{member.position}</span>}
                    {member.category !== member.position && (
                      <span className="md:hidden block mt-1 text-xs font-medium text-slate-500">{member.category}</span>
                    )}
                  </th>
                  <td className="hidden md:table-cell px-5 py-4 font-medium text-slate-600">{member.category}</td>
                  <td className="px-4 sm:px-5 py-4 font-bold text-[#0d315c]">{member.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {NMCC_TENURE.map((item) => (
              <div key={item.label}>
                <dt className="font-black text-[#0d315c]">{item.label}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-600 leading-relaxed">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="smru-section">
        <div className="smru-container grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <UniversitySectionHeader title="What the committee does" align="left" className="mb-6" />
            <ul className="divide-y divide-[#d8e8fb] border-y border-[#d8e8fb]">
              {NMCC_DUTIES.map((duty) => (
                <li key={duty.clause} className="py-5">
                  <h3 className="font-black text-[#0d315c]">{duty.title}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-600 leading-relaxed">{duty.text}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">UGC framework, clause {duty.clause}</p>
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start bg-white border border-[#d8e8fb] cut-corner-panel p-7">
            <FaShieldAlt className="text-[#019e6e] mb-4" size={22} aria-hidden="true" />
            <h2 className="text-xl font-black text-[#0d315c] mb-3">Contact the committee</h2>
            <p className="text-sm font-medium text-slate-600 leading-relaxed mb-4">
              The Registrar is the committee&apos;s Chairperson. Write to the Registrar&apos;s Office:
            </p>
            <a href={`mailto:${SITE_CONTACT.registrarEmail}`} className="text-sm font-black text-[#017a55] underline underline-offset-4 break-all">
              {SITE_CONTACT.registrarEmail}
            </a>
            <ul className="mt-6 pt-5 border-t border-[#d8e8fb] space-y-3 text-sm font-bold">
              <li><Link href="/anti-ragging" className="text-[#0d315c] hover:text-[#017a55]">Anti-Ragging Cell</Link></li>
              <li><Link href="/grievance-redressal" className="text-[#0d315c] hover:text-[#017a55]">Grievance Redressal</Link></li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}
