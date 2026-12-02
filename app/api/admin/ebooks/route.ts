import { NextResponse } from "next/server";
export const dynamic = 'force-dynamic';
import { getSupabaseAdmin } from "@/app/lib/supabase";
import { fetchSystemeApi } from "@/app/lib/systemeio";

export async function GET() {
  const { data, error } = await getSupabaseAdmin()
    .from("lead_magnets")
    .select("*")
    .order("created_at", { ascending: false })
    .order("id");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ebooks: data });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, slug, description, file_url, benefits } = body;

  if (!title || !slug || !file_url) {
    return NextResponse.json({ error: "Champs requis manquants." }, { status: 400 });
  }

  // Création du tag dans Systeme.io
  const tagName = `Lead Magnet - ${title}`;
  let tagId = null;

  try {
    const newTagRes = await fetchSystemeApi<{ id?: number | string }>("/tags", {
      method: "POST",
      body: JSON.stringify({ name: tagName }),
    });
    tagId = newTagRes.data?.id || null;
  } catch (err) {
    console.error("Erreur création tag Systeme.io:", err);
  }

  const { data, error } = await getSupabaseAdmin()
    .from("lead_magnets")
    .insert({
      title,
      slug,
      description,
      file_url,
      benefits,
      systemeio_tag_id: tagId,
      is_active: false,
    })
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, ebook: data });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, is_active, title, description, benefits } = body;

  const updateData: Record<string, unknown> = {};
  if (is_active !== undefined) updateData.is_active = is_active;
  if (title !== undefined) updateData.title = title;
  if (description !== undefined) updateData.description = description;
  if (benefits !== undefined) updateData.benefits = benefits;

  const { data, error } = await getSupabaseAdmin()
    .from("lead_magnets")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, ebook: data });
}

export async function DELETE(request: Request) {
  const body = await request.json();
  const { id } = body;

  const { error } = await getSupabaseAdmin().from("lead_magnets").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
