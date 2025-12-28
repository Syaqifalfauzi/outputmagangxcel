import { projects } from "@/data/projects";
import { members } from "@/data/members";
import Image from "next/image";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const project = projects.find(
    (p) => p.id === Number(id)
  );

  if (!project) {
    return (
      <div className="pt-24 px-6 text-center text-muted">
        Proyek tidak ditemukan
      </div>
    );
  }
const projectMembers = members.filter((m) =>
  project.memberIds.includes(m.id)
);

  return (
    <>
      <Navbar />

      <main className="pt-24 pb-16 bg-background">
        <div className="max-w-5xl mx-auto px-6 space-y-12">

          {/* Header */}
          <div>
            <h1 className="text-3xl font-semibold mb-2">
              {project.title}
            </h1>
            <p className="text-muted leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Metadata */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-sm">
            <div>
              <span className="font-medium">Jenis Kegiatan</span>
              <p className="text-muted">{project.type}</p>
            </div>
            <div>
              <span className="font-medium">Lokasi</span>
              <p className="text-muted">{project.location}</p>
            </div>
            {project.surveyDate && (
              <div>
                <span className="font-medium">Tanggal Survei</span>
                <p className="text-muted">{project.surveyDate}</p>
              </div>
            )}
          </div>

          {/* Team */}
          <div>
            <h2 className="text-xl font-semibold mb-6">
              Tim Pelaksana Proyek
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
              {projectMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-white border border-border
                  rounded-2xl p-5 text-center
                  hover:shadow-md transition"
                >
                  {/* Photo */}
                  <div
                    className="relative w-full mb-4 rounded-xl
                    bg-surface flex items-center justify-center
                    aspect-[3/4]"
                  >
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>

                  <h3 className="font-medium">
                    {member.name}
                  </h3>
                  <p className="text-sm text-muted">
                    {member.nim}
                  </p>
                </div>
              ))}
            </div>
          </div>
{/* Preview Hasil Proyek */}
<div>
  <h2 className="text-xl font-semibold mb-4">
    Pratinjau Hasil Pemetaan
  </h2>

  <p className="text-sm text-muted mb-6">
    Klik pada gambar pratinjau untuk mengunduh dokumen hasil
    pemetaan dalam format PDF.
  </p>

  <a
    href={project.previewPdf}
    download
    target="_blank"
    rel="noopener noreferrer"
    className="group block"
  >
    <div
      className="relative w-full overflow-hidden
      rounded-2xl border border-border bg-surface"
    >
      {/* Image */}
      <div className="relative aspect-[4/3]">
        <Image
          src={project.preview}
          alt={`Pratinjau hasil ${project.title}`}
          fill
          className="object-contain p-4 transition-transform
          group-hover:scale-[1.02]"
        />
      </div>

      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/40 opacity-0
        group-hover:opacity-100 transition
        flex items-center justify-center"
      >
        <span
          className="px-6 py-3 rounded-full
          bg-white text-sm font-medium text-primary"
        >
          Unduh PDF
        </span>
      </div>
    </div>
  </a>
</div>
        </div>
      </main>

      <Footer />
    </>
  );
}
