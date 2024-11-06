export interface Code {
  code: number;
  message: string;
}

export interface Meta {
  current_page: number;
  first_page: number;
  first_page_url: string;
  last_page: number;
  last_page_url: string;
  next_page_url: number | null;
  per_page: number;
  previous_page_url: number | null;
  total: number;
}
