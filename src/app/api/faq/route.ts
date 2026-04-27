import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function GET(request: NextRequest) {
  try {
    const { data: faqs, error } = await supabase
      .from('faqs')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    const staticFaqs = [
      {
        id: 'static-1',
        question: 'How do I create a new blog post?',
        answer: 'Blog posts are currently managed by our editorial team. Use the support form to inquire about contributing.',
      },
      {
        id: 'static-2',
        question: 'Do I need an account to read blogs?',
        answer: 'Yes, account creation and login are required to access blog content and the FAQ section.',
      },
      {
        id: 'static-3',
        question: 'How can I contact support?',
        answer: 'Use the support form on this page. Our team typically responds within 24-48 hours.',
      },
    ];

    return NextResponse.json({ faqs: [...staticFaqs, ...(faqs || [])] });
  } catch (error) {
    console.error('Error fetching FAQs:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
