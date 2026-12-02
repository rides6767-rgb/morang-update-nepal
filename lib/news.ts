export type NewsArticle = {
  id: string; title: string; slug: string; summary: string; content: string;
  category: string; location: string | null; image_url: string | null;
  author: string; published: boolean; created_at: string; published_at: string | null;
};
export const categories = ["सबै समाचार","मोरङ","सुनसरी","विराटनगर","इटहरी","धरान","कोशी प्रदेश","राष्ट्रिय","राजनीति","खेलकुद","मनोरञ्जन","प्रविधि"];
export function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^\w\u0900-\u097F -]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-");
}
export function excerpt(value: string, n=150) { return value.length > n ? value.slice(0,n).trim()+"…" : value; }
