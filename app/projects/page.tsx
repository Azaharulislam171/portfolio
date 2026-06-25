'use client'
import React, { useState } from 'react'
import Sidebar from "../components/Sidebar";
import ProjectCards from "../components/ProjectCards";
import { MainNavbar } from '../components/MainNavbar';

const Page = () => { // Renamed from 'page' to 'Page'
  const [category, setCategory] = useState<string>("all");

  return (
    <>
      <MainNavbar />
      <div className="flex min-h-screen">
        <div className="shrink-0">
          <Sidebar setCategory={setCategory} />
        </div>
        <div className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6">
          <ProjectCards category={category} />
        </div>
      </div>
    </>
  );
}

export default Page;