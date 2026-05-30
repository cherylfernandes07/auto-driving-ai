// import { everos } from "@/app/lib/everos";
// import ChatWindow from "./chat-window";
// import { clearAllMemories } from "./chat-actions";

// interface MemoryItem {
//   id: string;
//   timestamp: number;
//   content?: string;
//   episode?: string;
//   summary?: string;
//   tags?: string[];
// }

// export default async function ChatPage() {
//   // In a real app, get this from your auth session (e.g. const session = await auth())
//   const userId = "user_alice_123";

//   // Fetch the latest extracted memories to show in the UI
//   const memoriesRes = await everos.getMemories(userId);
//   const memories = (memoriesRes.data?.memories || []) as MemoryItem[];

//   return (
//     <div className="max-w-6xl mx-auto p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
//       <div className="md:col-span-2 space-y-6">
//         <h1 className="text-2xl font-bold">Memory-Augmented Chat</h1>
//         <ChatWindow userId={userId} />
//         <p className="text-xs text-zinc-500">
//           Note: EverOS extracts memories in the background. New messages may take a minute to appear in the list.
//         </p>
//       </div>

//       <div className="space-y-6">
//         <div className="flex items-center justify-between">
//           <h2 className="text-lg font-semibold">Extracted Memories</h2>
//           <form action={clearAllMemories.bind(null, userId)}>
//             <button className="text-xs text-red-500 hover:underline">Clear All</button>
//           </form>
//         </div>
        
//         <div className="space-y-3">
//           {memories.length === 0 ? (
//             <div className="text-sm text-zinc-500 italic">No memories extracted yet.</div>
//           ) : (
//             memories.map((m) => (
//               <div 
//                 key={m.id} 
//                 className="p-3 text-xs border rounded bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
//               >
//                 <div className="font-medium mb-1 text-zinc-500">
//                   {new Date(m.timestamp).toLocaleDateString()}
//                 </div>
//                 <p className="text-zinc-800 dark:text-zinc-200">{m.content || m.episode || m.summary || "(No content)"}</p>
//                 {m.tags?.map((tag: string) => (
//                   <span key={tag} className="inline-block mt-2 mr-1 px-1 bg-zinc-200 dark:bg-zinc-700 rounded text-[10px]">
//                     #{tag}
//                   </span>
//                 ))}
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }