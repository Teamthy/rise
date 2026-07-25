const habits = [{ id: 'seed', name: 'Morning routine', frequency: 'Daily', streak: 12 }];

export async function GET() {
    return Response.json(habits);
}

export async function POST(request: Request) {
    const body = await request.json();
    const habit = { id: crypto.randomUUID(), ...body, streak: 1 };
    habits.push(habit);
    return Response.json(habit);
}
