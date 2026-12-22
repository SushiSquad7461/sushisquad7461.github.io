/**
 * Site-wide settings. This is the file to edit for the most common updates:
 * opening/closing recruiting, changing links, or updating contact emails.
 */
export const site = {
  name: 'Sushi Squad',
  team: 'FRC Team 7461',
  location: 'Redmond, WA',
  description:
    'Sushi Squad (FRC Team 7461) is a student-led community FIRST Robotics Competition team based in Redmond, Washington.',

  recruiting: {
    /** Set to `true` when applications are open. Shows the "Join us" button everywhere. */
    open: false,
    /** Application form, used when `open` is true. */
    formUrl: 'https://forms.gle/YCLe6WxAX2Y9mdBk6',
    /** Shown on the home page while `open` is false. */
    closedMessage: 'Applications are currently closed and will reopen in June 2027.',
  },

  email: {
    general: 'team@sushisquad.org',
    sponsorship: 'team7461@gmail.com',
  },

  links: {
    donate: 'https://www.paypal.com/donate?hosted_button_id=VTSBCU7UZFPLN',
    shop: 'https://shop.sushisquad.org/',
    instagram: 'https://www.instagram.com/sushisquad7461/',
    github: 'https://github.com/SushiSquad7461',
    calendar:
      'https://calendar.google.com/calendar/embed?src=c_dn187jjokiiprl9g7cvfu3m3ak%40group.calendar.google.com&ctz=America%2FLos_Angeles',
    mentorHub:
      'https://redmondrobotics.notion.site/Sushi-Squad-Mentor-Hub-59c08da626ac40dfa8a2efe0e1069781',
    parentHub:
      'https://redmondrobotics.notion.site/Sushi-Squad-Parent-Hub-efa4bc7beecc4716a1e3d29e85a0eb00',
  },
};

/** Main navigation. `href` values starting with `/#` jump to a home page section. */
export const nav = [
  { label: 'About', href: '/#about' },
  { label: 'Shop', href: site.links.shop },
  { label: 'Sponsors', href: '/#sponsors' },
  { label: 'History', href: '/history' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/#contact' },
];
