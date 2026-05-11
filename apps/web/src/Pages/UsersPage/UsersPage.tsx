import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useUsers } from "../../Store/UsersContext";
import { formatDate } from "@gymflow/shared";
import { ROUTES } from "../../Router/types";
import { UserCard } from "./UserCard";
import { ROLE_BADGE } from "./constants";

export function UsersPage() {
  const { users } = useUsers();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filtered = users.filter((user) =>
    user.fullName.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
              Users
            </h1>
            <p className="text-text-secondary mt-1">{users.length} total</p>
          </div>
          <button
            onClick={() => navigate(ROUTES.userNew)}
            className="sm:self-start px-5 py-2.5 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition shadow-sm"
          >
            + Add User
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 border border-border rounded-lg bg-surface text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary transition"
          />
        </motion.div>

        <div className="hidden sm:block bg-surface rounded-xl shadow-sm overflow-hidden border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="text-left px-6 py-3 text-text-secondary font-medium">
                  Name
                </th>
                <th className="text-left px-6 py-3 text-text-secondary font-medium">
                  Role
                </th>
                <th className="text-left px-6 py-3 text-text-secondary font-medium">
                  Date of Birth
                </th>
                <th className="text-left px-6 py-3 text-text-secondary font-medium">
                  Created
                </th>
                <th className="px-6 py-3" />
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-12 text-text-muted"
                    >
                      No users found
                    </td>
                  </tr>
                ) : (
                  filtered.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ delay: index * 0.04 }}
                      className="border-b border-border hover:bg-muted transition cursor-pointer"
                      onClick={() => navigate(ROUTES.userEdit(user.id))}
                    >
                      <td className="px-6 py-4 font-medium text-text-primary">
                        {user.fullName}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${ROLE_BADGE[user.role]}`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-text-secondary">
                        {formatDate(user.dateOfBirth)}
                      </td>
                      <td className="px-6 py-4 text-text-muted">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="text-primary hover:text-primary-dark text-sm font-medium">
                          Edit →
                        </span>
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Cards — mobile */}
        <div className="sm:hidden space-y-3">
          <AnimatePresence initial={false}>
            {filtered.length === 0 ? (
              <p className="text-center py-12 text-text-muted">
                No users found
              </p>
            ) : (
              filtered.map((user, index) => (
                <UserCard
                  key={user.id}
                  user={user}
                  index={index}
                  onClick={() => navigate(ROUTES.userEdit(user.id))}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
