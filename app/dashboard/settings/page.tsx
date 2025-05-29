"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ModeToggle";
import { Separator } from "@/components/ui/separator";

const SettingsPage = () => {
  return (
    <div className="min-h-screen bg-[#f7f5ff] dark:bg-[#131218] p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-[#4b3ca8] dark:text-white mb-8">
          Settings
        </h1>

        {/* Profile Settings */}
        <section className="mb-10 bg-white dark:bg-[#1b1b26] p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Profile</h2>
          <div className="grid gap-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Enter your name" />
            </div>
            <div>
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" placeholder="your@email.com" />
            </div>
            <div>
              <Label htmlFor="avatar">Avatar URL</Label>
              <Input id="avatar" placeholder="https://..." />
            </div>
            <Button className="mt-4 bg-[#4b3ca8] hover:bg-[#3c2f89] text-white">
              Save Changes
            </Button>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Account Settings */}
        <section className="mb-10 bg-white dark:bg-[#1b1b26] p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Account</h2>
          <div className="grid gap-4">
            <div>
              <Label htmlFor="password">Change Password</Label>
              <Input id="password" type="password" placeholder="New password" />
            </div>
            <div>
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm new password"
              />
            </div>
            <Button className="mt-4 bg-[#4b3ca8] hover:bg-[#3c2f89] text-white">
              Update Password
            </Button>
          </div>
        </section>

        <Separator className="my-8" />

        {/* Preferences */}
        <section className="mb-10 bg-white dark:bg-[#1b1b26] p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Preferences</h2>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Theme Mode
            </span>
            <ModeToggle />
          </div>
        </section>

        <Separator className="my-8" />

        {/* Subscription */}
        <section className="mb-10 bg-white dark:bg-[#1b1b26] p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Subscription</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            You're currently on the <strong>Pro</strong> plan.
          </p>
          <Button variant="outline" className="border-[#4b3ca8] text-[#4b3ca8]">
            Manage Subscription
          </Button>
        </section>

        <Separator className="my-8" />

        {/* Danger Zone */}
        <section className="bg-white dark:bg-[#1b1b26] p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4 text-red-600">Danger Zone</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Permanently delete your account. This action is irreversible.
          </p>
          <Button variant="destructive">Delete Account</Button>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
