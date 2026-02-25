"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { User, Shield, Trash2 } from "lucide-react";

export default function SettingsPage() {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState({ name: "", email: "" });
    const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
    const [stats, setStats] = useState({ exams: 0, roadmaps: 0, chatMessages: 0 });

    useEffect(() => {
        fetch("/api/user")
            .then((r) => r.json())
            .then((data) => {
                if (data.user) {
                    setProfile({ name: data.user.name, email: data.user.email });
                }
                if (data.stats) {
                    setStats(data.stats);
                }
            })
            .catch(() => { });
    }, []);

    const updateProfile = async () => {
        setLoading(true);
        try {
            const res = await fetch("/api/user", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: profile.name, email: profile.email })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            toast({ title: "Profile updated", variant: "success" });
        } catch (err: any) {
            toast({ title: "Update failed", description: err.message, variant: "error" });
        } finally {
            setLoading(false);
        }
    };

    const changePassword = async () => {
        if (passwords.new !== passwords.confirm) {
            toast({ title: "Passwords don't match", variant: "error" });
            return;
        }
        if (passwords.new.length < 8) {
            toast({ title: "Password must be at least 8 characters", variant: "error" });
            return;
        }
        setLoading(true);
        try {
            const res = await fetch("/api/user", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ newPassword: passwords.new })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error);
            toast({ title: "Password changed", variant: "success" });
            setPasswords({ current: "", new: "", confirm: "" });
        } catch (err: any) {
            toast({ title: "Failed", description: err.message, variant: "error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                <h2 className="text-lg font-semibold text-slate-100">Settings</h2>
                <p className="text-sm text-slate-400">
                    Manage your account and preferences.
                </p>
            </motion.div>

            {/* Usage Stats */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 }}
                className="grid grid-cols-3 gap-4"
            >
                <Card className="p-4 text-center">
                    <p className="text-2xl font-bold text-brand-400">{stats.exams}</p>
                    <p className="text-[11px] text-slate-500">Exam papers</p>
                </Card>
                <Card className="p-4 text-center">
                    <p className="text-2xl font-bold text-purple-400">{stats.roadmaps}</p>
                    <p className="text-[11px] text-slate-500">Roadmaps</p>
                </Card>
                <Card className="p-4 text-center">
                    <p className="text-2xl font-bold text-emerald-400">{stats.chatMessages}</p>
                    <p className="text-[11px] text-slate-500">Chat messages</p>
                </Card>
            </motion.div>

            {/* Profile */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
            >
                <Card className="p-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-4 w-4 text-brand-400" />
                            Profile
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="text-xs text-slate-400">Full name</label>
                                <Input
                                    value={profile.name}
                                    onChange={(e) =>
                                        setProfile((p) => ({ ...p, name: e.target.value }))
                                    }
                                    placeholder="Your name"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-slate-400">Email</label>
                                <Input
                                    type="email"
                                    value={profile.email}
                                    onChange={(e) =>
                                        setProfile((p) => ({ ...p, email: e.target.value }))
                                    }
                                    placeholder="you@college.edu"
                                />
                            </div>
                        </div>
                        <Button
                            className="mt-4"
                            onClick={updateProfile}
                            loading={loading}
                            size="sm"
                        >
                            Save changes
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Password */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
            >
                <Card className="p-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-4 w-4 text-brand-400" />
                            Change Password
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <label className="text-xs text-slate-400">New password</label>
                                <Input
                                    type="password"
                                    value={passwords.new}
                                    onChange={(e) =>
                                        setPasswords((p) => ({ ...p, new: e.target.value }))
                                    }
                                    placeholder="Minimum 8 characters"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-slate-400">Confirm password</label>
                                <Input
                                    type="password"
                                    value={passwords.confirm}
                                    onChange={(e) =>
                                        setPasswords((p) => ({ ...p, confirm: e.target.value }))
                                    }
                                    placeholder="Repeat password"
                                />
                            </div>
                        </div>
                        <Button
                            className="mt-4"
                            onClick={changePassword}
                            loading={loading}
                            size="sm"
                        >
                            Update password
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Danger Zone */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
            >
                <Card className="border-rose-500/20 p-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-rose-400">
                            <Trash2 className="h-4 w-4" />
                            Danger Zone
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-slate-400">
                            Once you delete your account, all data will be permanently removed.
                            This action cannot be undone.
                        </p>
                        <Button variant="danger" size="sm" className="mt-4">
                            Delete account
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
