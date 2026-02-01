import { Bookmark } from 'lucide-react';
import { useState } from 'react';

interface BookmarkButtonProps {
  title: string;
  url: string;
}

export default function BookmarkButton({ title, url }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleBookmark = () => {
    console.log(`Saved: ${url}`);
    console.log(`Title: ${title}`);
    setIsBookmarked(true);

    // 実際の実装では、ここでSupabaseにデータを保存します
    // Example:
    // await supabase.from('bookmarks').insert({
    //   title,
    //   url,
    //   user_id: user.id
    // });

    setTimeout(() => setIsBookmarked(false), 2000);
  };

  return (
    <button
      onClick={handleBookmark}
      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
        isBookmarked
          ? 'bg-purple-600 text-white'
          : 'bg-slate-700/50 text-slate-300 hover:bg-purple-600/20 hover:text-purple-400'
      }`}
      disabled={isBookmarked}
    >
      <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
      {isBookmarked ? 'Saved!' : 'Bookmark'}
    </button>
  );
}
