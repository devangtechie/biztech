import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { VideoRoomClient } from "./video-room-client";

interface MeetingPageProps {
  params: {
    token: string;
  };
}

export const metadata = {
  title: "Live Video Demo Room | Neoatom Biztech",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function VideoMeetingPage({ params }: MeetingPageProps) {
  const meeting = await prisma.videoMeeting.findUnique({
    where: { meetingToken: params.token },
    include: {
      laptop: {
        include: {
          images: { take: 1 },
        },
      },
    },
  });

  if (!meeting) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <VideoRoomClient meeting={meeting} />
    </div>
  );
}
