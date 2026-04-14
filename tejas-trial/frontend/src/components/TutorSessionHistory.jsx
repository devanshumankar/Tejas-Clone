import React, { useEffect, useState } from "react";
import {
	collection,
	query,
	where,
	orderBy,
	onSnapshot,
	doc,
	updateDoc,
	serverTimestamp,
	getDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { Calendar, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ChatButton from "./ChatButton";

/* Date formatter */
const formatDate = (timestamp) => {
	if (!timestamp) return "N/A";
	return timestamp.toDate().toLocaleDateString("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric",
	});
};

export default function TutorSessionHistory() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const [active, setActive] = useState([]);
	const [completed, setCompleted] = useState([]);
	const [loading, setLoading] = useState(true);
	const [currentPage, setCurrentPage] = useState(1);
	const [currentPageActive, setCurrentPageActive] = useState(1);
	const itemsPerPage = 10; // Adjust as needed

	/* ACTIVE */
	useEffect(() => {
		if (!user?.uid) return;

		const q = query(
			collection(db, "questions"),
			where("status", "==", "accepted"),
			where("acceptedBy", "==", user.uid),
			orderBy("createdAt", "desc"),
		);

		return onSnapshot(q, (snap) => {
			setActive(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
		});
	}, [user]);

	/* COMPLETED */
	useEffect(() => {
		if (!user?.uid) return;

		const q = query(
			collection(db, "questions"),
			where("status", "==", "completed"),
			where("acceptedBy", "==", user.uid),
			orderBy("completedAt", "desc"),
		);

		return onSnapshot(q, (snap) => {
			setCompleted(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
			setLoading(false);
		});
	}, [user]);

	const handleCompleted = async (id) => {
		// Mark question completed
		await updateDoc(doc(db, "questions", id), {
			status: "completed",
			completedAt: serverTimestamp(),
		});

		// 🔥 Final hard end of the call (NO MORE REJOINS)
		await updateDoc(doc(db, "calls", id), {
			ended: true,
			endedAt: serverTimestamp(),
			tutorOnline: false,
		});
	};

	const handleJoin = async (id) => {
		// Check the QUESTION status instead of the CALL 'ended' flag
		const questionSnap = await getDoc(doc(db, "questions", id));

		if (questionSnap.exists() && questionSnap.data()?.status === "completed") {
			alert(
				"This lesson is officially marked as completed and cannot be rejoined.",
			);
			return;
		}

		// Allow join regardless of whether the last call was 'ended'
		navigate(`/tutor/session/${id}`);
	};

	const totalPages = Math.ceil(completed.length / itemsPerPage);
	const startIndex = (currentPage - 1) * itemsPerPage;
	const endIndex = startIndex + itemsPerPage;
	const currentCompleted = completed.slice(startIndex, endIndex);

	const totalPagesActive = Math.ceil(active.length / itemsPerPage);
	const startIndexActive = (currentPageActive - 1) * itemsPerPage;
	const endIndexActive = startIndexActive + itemsPerPage;
	const currentActive = active.slice(startIndexActive, endIndexActive);

	const handlePageChange = (page) => {
		setCurrentPage(page);
	};

	const handlePageChangeActive = (page) => {
		setCurrentPageActive(page);
	};

	const handlePrevPage = () => {
		if (currentPage > 1) setCurrentPage(currentPage - 1);
	};

	const handleNextPage = () => {
		if (currentPage < totalPages) setCurrentPage(currentPage + 1);
	};

	const handlePrevPageActive = () => {
		if (currentPageActive > 1) setCurrentPageActive(currentPageActive - 1);
	};

	const handleNextPageActive = () => {
		if (currentPageActive < totalPagesActive)
			setCurrentPageActive(currentPageActive + 1);
	};

	return (
		<div className="min-h-screen bg-black px-6 py-24">
			<div className="max-w-6xl mx-auto">
				{/* ACTIVE */}
				<div className="mb-20">
					<h2 className="text-2xl font-bold text-white mb-6">
						Active Sessions ({active.length})
					</h2>
					{active.length === 0 ?
						<div className="border border-dashed border-white/10 p-10 rounded-2xl text-center text-zinc-500">
							No active sessions
						</div>
					:	<>
							<div className="grid gap-6">
								{currentActive.map((s, i) => (
									<motion.div
										key={s.id}
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: i * 0.05 }}
										className="flex justify-between items-center p-8 bg-zinc-900/50 border border-white/10 rounded-2xl"
									>
										<div className="flex gap-4 items-center">
											<div className="w-8 h-8 bg-sky-500 rounded-full flex items-center justify-center">
												<span className="text-white font-bold text-sm">
													{s.studentName
														?.charAt(0)
														?.toUpperCase() || "S"}
												</span>
											</div>
											<div>
												<h3 className="text-white font-bold">
													{s.title}
												</h3>
												<p className="text-xs text-zinc-500">
													Student:{" "}
													{s.studentName || "Anonymous"}
												</p>
											</div>
										</div>
										<div className="flex gap-3">
											<ChatButton sessionId={s.id} role="tutor" />
											<button
												onClick={() => handleJoin(s.id)}
												className="px-6 py-3 rounded-full bg-sky-500 text-black font-bold hover:bg-sky-400 transition"
											>
												Join Session
											</button>
											<button
												onClick={() => handleCompleted(s.id)}
												className="px-6 py-3 rounded-full bg-emerald-500 text-white font-bold hover:bg-emerald-400 transition"
											>
												Mark Complete
											</button>
										</div>
									</motion.div>
								))}
							</div>

							{active.length > itemsPerPage && (
								<div className="flex justify-center items-center mt-8 space-x-2">
									<button
										onClick={handlePrevPageActive}
										disabled={currentPageActive === 1}
										className="px-3 py-2 rounded-lg bg-zinc-800 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
									>
										<ChevronLeft size={16} />
									</button>
									{Array.from(
										{ length: totalPagesActive },
										(_, i) => i + 1,
									).map((page) => (
										<button
											key={page}
											onClick={() => handlePageChangeActive(page)}
											className={`px-3 py-2 rounded-lg transition-colors ${
												currentPageActive === page ?
													"bg-sky-500 text-white"
												:	"bg-zinc-800 text-white hover:bg-zinc-700"
											}`}
										>
											{page}
										</button>
									))}
									<button
										onClick={handleNextPageActive}
										disabled={currentPageActive === totalPagesActive}
										className="px-3 py-2 rounded-lg bg-zinc-800 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
									>
										<ChevronRight size={16} />
									</button>
								</div>
							)}
						</>
					}
				</div>

				{/* COMPLETED */}
				<h2 className="text-2xl font-bold text-white mb-6">Completed Sessions</h2>

				{loading ?
					<p className="text-zinc-500">Loading...</p>
				: completed.length === 0 ?
					<div className="border border-dashed border-white/10 p-10 rounded-2xl text-center text-zinc-500">
						No completed sessions
					</div>
				:	<>
						<div className="grid gap-6">
							{currentCompleted.map((s, i) => (
								<motion.div
									key={s.id}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ delay: i * 0.05 }}
									className="flex justify-between items-center p-8 bg-zinc-900/50 border border-white/10 rounded-2xl"
								>
									<div className="flex gap-4 items-center">
										<CheckCircle2 className="text-emerald-500" />
										<div>
											<h3 className="text-white font-bold">
												{s.title}
											</h3>
											<p className="text-xs text-zinc-500">
												<Calendar
													size={12}
													className="inline mr-1"
												/>
												{formatDate(s.completedAt)}
											</p>
										</div>
									</div>

									<ChevronRight className="text-zinc-500" />
								</motion.div>
							))}
						</div>

						{!loading && totalPages > 1 && (
							<div className="flex justify-center items-center mt-8 space-x-2">
								<button
									onClick={handlePrevPage}
									disabled={currentPage === 1}
									className="px-3 py-2 rounded-lg bg-zinc-800 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
								>
									<ChevronLeft size={16} />
								</button>
								{Array.from({ length: totalPages }, (_, i) => i + 1).map(
									(page) => (
										<button
											key={page}
											onClick={() => handlePageChange(page)}
											className={`px-3 py-2 rounded-lg transition-colors ${
												currentPage === page ?
													"bg-sky-500 text-white"
												:	"bg-zinc-800 text-white hover:bg-zinc-700"
											}`}
										>
											{page}
										</button>
									),
								)}
								<button
									onClick={handleNextPage}
									disabled={currentPage === totalPages}
									className="px-3 py-2 rounded-lg bg-zinc-800 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-700 transition-colors"
								>
									<ChevronRight size={16} />
								</button>
							</div>
						)}
					</>
				}
			</div>
		</div>
	);
}
