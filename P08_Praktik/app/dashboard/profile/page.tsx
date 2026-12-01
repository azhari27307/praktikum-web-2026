
import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function ProfileContent() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) {
    redirect("/login");
  }

  const userData = JSON.parse(sessionCookie.value);

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">
          Profil Mahasiswa
        </h1>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-slate-500">Nama Lengkap</p>
            <p className="font-semibold text-slate-800">
              {userData.name}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">NIM</p>
            <p className="font-semibold text-slate-800">
              {userData.nim || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Email</p>
            <p className="font-semibold text-slate-800">
              {userData.email}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Hak Akses</p>
            <p className="font-semibold text-slate-800">
              {userData.role}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<p className="p-6">Memuat Profil...</p>}>
      <ProfileContent />
    </Suspense>
  );
}
