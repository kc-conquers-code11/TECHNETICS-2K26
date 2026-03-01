import { supabase } from '@/lib/supabase';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const revalidate = 0; // Disable cache for admin

export default async function AdminPage() {
  const { data: enrollments, error: enrollError } = await supabase
    .from('enrollments')
    .select('*')
    .order('created_at', { ascending: false });

  const { data: messages, error: msgError } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-stone pt-32 pb-24 px-4 font-body text-white">
      <SectionHeading>Admin Dashboard</SectionHeading>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 mt-12">
        {/* Enrollments */}
        <div className="bg-[#2a2a2a] border-4 border-[#111] shadow-[8px_8px_0_0_#111] p-6">
          <h3 className="font-pixel text-[#5b8731] text-2xl mb-6">Recent Enrollments</h3>
          {enrollError ? (
            <p className="text-red-500">Error fetching enrollments or table does not exist yet.</p>
          ) : enrollments?.length === 0 ? (
            <p className="text-gray-400">No enrollments found.</p>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4">
              {enrollments?.map((e: { id: string; event_name: string; email: string; created_at: string }) => (
                <div key={e.id} className="border-b border-[#444] pb-4">
                  <p className="font-pixel text-sm text-yellow-500">{e.event_name}</p>
                  <p className="text-lg">{e.email}</p>
                  <p className="text-xs text-gray-500">{new Date(e.created_at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="bg-[#2a2a2a] border-4 border-[#111] shadow-[8px_8px_0_0_#111] p-6">
          <h3 className="font-pixel text-[#5b8731] text-2xl mb-6">Contact Messages</h3>
          {msgError ? (
            <p className="text-red-500">Error fetching messages or table does not exist yet.</p>
          ) : messages?.length === 0 ? (
            <p className="text-gray-400">No messages found.</p>
          ) : (
            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-4">
              {messages?.map((m: { id: string; player_name: string; email: string; content: string; created_at: string }) => (
                <div key={m.id} className="border-b border-[#444] pb-4">
                  <div className="flex justify-between items-baseline mb-2">
                    <p className="font-pixel text-sm text-yellow-500">{m.player_name}</p>
                    <p className="text-xs text-gray-500">{new Date(m.created_at).toLocaleString()}</p>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{m.email}</p>
                  <p className="text-lg bg-[#111] p-3 border-l-4 border-[#5b8731]">{m.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
