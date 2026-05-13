import ProposalPageScreen from '../../../dynamic-proposal-page/components/ProposalPageScreen';
import { createClient } from '@/lib/supabase/client';

interface Props {
  params: {
    slug: string;
  };
}

export default async function ProposalSlugPage({ params }: Props) {
  const supabase = createClient();
  const { data: proposal, error } = await supabase
    .from('proposals')
    .select('*')
    .eq('slug', params.slug)
    .single();

  if (error || !proposal) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="max-w-xl text-center">
          <h1 className="text-3xl font-semibold mb-4">Proposal not found</h1>
          <p className="text-muted-foreground">
            We couldn't find a proposal for "<strong>{params.slug}</strong>".
          </p>
        </div>
      </div>
    );
  }

  return <ProposalPageScreen proposal={proposal as any} />;
}
