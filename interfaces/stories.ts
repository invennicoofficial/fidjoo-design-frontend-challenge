export interface Story {
  idx: number;
  id: string;
  created_at: string;
  children_id: string;
  time_between_generation_and_first_viewed: null;
  last_viewed_at: string | null;
  viewed_times: number;
  story_id: string;
  status: string;
  title: string;
  cover_image: string;
  note: 5;
  is_public: false;
}

export interface StoriesHeaderProps {
  title?: string;
  onViewAll?: () => void;
}

export interface StoryCardProps {
  id: string;
  title: string;
  imageUrl: string;
  onPress?: () => void;
}
