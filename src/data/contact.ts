export interface ContactConfig {
  /**
   * Set Shreya's verified email address here when provided
   * (e.g. 'shreya@example.com') to activate the mailto: link.
   */
  email?: string;
  githubUrl: string;
  /**
   * Set Shreya's verified LinkedIn profile URL here when provided.
   */
  linkedInUrl?: string;
  /**
   * Set a live form submission endpoint (e.g. Formspree or backend API URL)
   * when ready to enable live message delivery.
   */
  formEndpoint?: string;
}

export const CONTACT_CONFIG: ContactConfig = {
  email: undefined,
  githubUrl: 'https://github.com/shreyaa-hash',
  linkedInUrl: undefined,
  formEndpoint: undefined,
};
