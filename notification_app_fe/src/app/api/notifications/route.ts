import { NextRequest } from "next/server";

const mockNotifications = [
  {
    ID: "1",
    Type: "Placement",
    Message:
      "Microsoft placement drive scheduled",
    Timestamp: "2026-05-18T10:00:00Z",
  },
  {
    ID: "2",
    Type: "Result",
    Message:
      "Semester 6 results declared",
    Timestamp: "2026-05-17T14:00:00Z",
  },
  {
    ID: "3",
    Type: "Event",
    Message:
      "AI Workshop happening tomorrow",
    Timestamp: "2026-05-16T09:30:00Z",
  },
  {
    ID: "4",
    Type: "Placement",
    Message:
      "Amazon hiring challenge open",
    Timestamp: "2026-05-18T11:00:00Z",
  },
  {
    ID: "5",
    Type: "Event",
    Message:
      "Hackathon registrations started",
    Timestamp: "2026-05-15T12:00:00Z",
  },
];

export async function GET(
  request: NextRequest
) {
  try {
    const { searchParams } = new URL(
      request.url
    );

    const type =
      searchParams.get(
        "notification_type"
      );

    let filteredNotifications =
      mockNotifications;

    if (type && type !== "All") {
      filteredNotifications =
        mockNotifications.filter(
          (notification) =>
            notification.Type === type
        );
    }

    return Response.json({
      notifications:
        filteredNotifications,
    });
  } catch (error) {
    return Response.json(
      {
        error: "Internal server error",
      },
      {
        status: 500,
      }
    );
  }
}