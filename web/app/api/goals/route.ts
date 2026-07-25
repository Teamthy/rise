const goals = [{ id: 'seed', title: 'Read 24 books', targetDate: '2026-12-31', progress: 40 }];

export async function GET() {
    return Response.json(goals);
}

export async function POST(request: Request) {
    const body = await request.json();
    const goal = { id: crypto.randomUUID(), ...body, progress: 0 };
    goals.push(goal);
    return Response.json(goal);
}
