// Querying with "sanityFetch" will keep content automatically updated
// Before using it, import and render "<SanityLive />" in your layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
import { defineLive } from "next-sanity/live";
import { client } from './client'

const token = process.env.NEXT_PUBLIC_READ_TOKEN;
if(!token){
    throw new Error("NEXT_PUBLIC_READ_TOKEN is not set");
}
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
  fetchOptions: {
    revalidate : 0,
  }
});
