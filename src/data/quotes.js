/**
 * Easy-to-edit personalization file for Siddhi's 6-Chapter 3D Nationals Journey!
 * Customize any name, quote, Old Panvel detail, thoughts, or the finale good-luck letter below.
 */

export const JOURNEY_CONFIG = {
  athleteName: 'Siddhi',
  jerseyBackText: 'SIDDHI',
  jerseyNumber: '10',
  homeTown: 'Old Panvel',
  eventTitle: 'National Archery Championship',
  eventLocation: 'Assam',
  routeShort: 'OLD PANVEL → MUMBAI → KOLKATA → ASSAM',
  senderSignature: '— Always cheering the loudest for you',

  photos: {
    medal: './photos/medal.jpg',
    sunsetAim: './photos/sunset-aim.jpg',
    bullseye: './photos/bullseye.jpg',
    olympicDream: './photos/olympic-dream.jpg',
  },

  ticket: {
    trainBadge: 'NATIONALS CHAMPION EXPRESS',
    passenger: 'SIDDHI',
    fromCode: 'CSMT',
    fromCity: 'MUMBAI',
    viaCode: 'HWH',
    viaCity: 'KOLKATA',
    toCode: 'GHY',
    toCity: 'ASSAM',
    seat: 'GOLD-10X',
    coach: 'A1 • CHAMPION',
    departTime: '05:30 AM',
    winningQuote:
      'From Old Panvel mornings & State Gold to Assam Nationals — every arrow drawn in silence now flies for Gold. You’ve got this, Siddhi!',
    backNote:
      'Breathe deep. Trust your anchor. Clean release. Maa’s blessings & Olympic dreams ride with you to Assam!',
  },

  overthinkingThoughts: [
    'What if the wind shifts during finals in Assam...?',
    'Everyone at Nationals is so experienced... am I ready?',
    'What if my hand shakes on the last arrow...?',
  ],

  championMantras: [
    'I AM A CHAMPION!',
    'Trust the hours. Breathe. Release.',
    'One arrow at a time — Straight to GOLD!',
    'Old Panvel → Assam → Olympic Gold!',
  ],

  chapters: [
    {
      id: 'practice',
      index: 0,
      shortLabel: 'Practice',
      title: 'Evening Practice Ground',
      location: 'Golden Hour • Nature Field',
      quote:
        'Champions are forged under golden skies—tight groupings in the yellow, one calm breath at a time.',
      subtext:
        'Move Siddhi across the sunlit nature field, take practice shots with her white compound bow, then hop on her Ola Electric scooty home.',
    },
    {
      id: 'scooty-home',
      index: 1,
      shortLabel: 'Ola Ride Home',
      title: 'Riding Home to Old Panvel',
      location: 'Old Panvel • Scenic Nature Road',
      quote:
        'Cool evening breeze through the green Panvel hills—tires humming quietly on the Ola Electric after another hard day’s practice.',
      subtext:
        'Enjoy the nature ride home to Old Panvel with her bow case on the scooty, or tap to glide right to her front door.',
    },
    {
      id: 'home-night',
      index: 2,
      shortLabel: 'Home & Dream',
      title: 'Old Panvel Home • Dinner & Olympic Dream',
      location: 'Old Panvel • Cozy Home',
      quote:
        'Warm homemade food, a restless overthinking mind—until she looks up at her Olympic Gold dream on the wall and remembers who she is.',
      subtext:
        'Follow Siddhi from dinner to her spacious bedroom, turn overthinking doubts into champion belief, then rest through the starry night.',
    },
    {
      id: 'morning-blessing',
      index: 3,
      shortLabel: '5 AM & Maa',
      title: '5 AM Pack, Ticket, Maa’s Blessing & Station Ride',
      location: 'Old Panvel → Mumbai Station',
      quote:
        '“I am a Champion!” Pack the clothes and white bow, hold the winning ticket, take Maa’s Aashirwad, and ride the Ola scooty to the station.',
      subtext:
        'Pack her suitcase & bow kit, flip her 3D winning ticket, take Mom’s blessing with dahi-shakkar, and ride through fresh morning nature to the train!',
    },
    {
      id: 'train',
      index: 4,
      shortLabel: 'Train Journey',
      title: 'Mumbai → Kolkata → Assam',
      location: 'Across India by Rail',
      quote:
        'Over lush valleys, starry plains, Howrah Bridge, and misty Assam tea hills—every kilometer leads straight to the podium.',
      subtext:
        'Cruise along the 3D nature tracks, blow the train horn, or jump between Mumbai, Night Express, Kolkata, and Assam.',
    },
    {
      id: 'arena',
      index: 5,
      shortLabel: 'Assam Arena',
      title: 'Assam Nationals Arena',
      location: 'National Archery Stadium • Assam',
      quote:
        'Quiet the overthinking. Remember your Olympic dream. Draw steady and paint the target pure GOLD!',
      subtext:
        'Walk Siddhi across the lush Assam National stadium or play Shoot the Gold to unlock fireworks & your heartfelt good-luck letter.',
    },
  ],

  trainStops: [
    {
      id: 'mumbai',
      t: 0.08,
      name: 'Mumbai (CSMT)',
      timeLabel: 'Day 1 • Golden Morning',
      headline: 'All Aboard from Mumbai!',
      quote:
        'Carrying Maa’s blessing, Old Panvel pride, and State Gold determination onto the express.',
      signboardTitle: 'MUMBAI CSMT',
      signboardQuote: 'I AM A CHAMPION!',
    },
    {
      id: 'night',
      t: 0.38,
      name: 'Night Express',
      timeLabel: 'Night • Under the Stars',
      headline: 'Starlit Miles Ahead',
      quote:
        'No overthinking in the quiet dark—just steady breath, calm heart, and eyes locked on the 10-ring.',
      signboardTitle: 'NIGHT EXPRESS',
      signboardQuote: 'FOCUS. BREATHE. RELEASE.',
    },
    {
      id: 'kolkata',
      t: 0.66,
      name: 'Kolkata (Howrah)',
      timeLabel: 'Day 2 • Sunrise Crossing',
      headline: 'Crossing Howrah Bridge!',
      quote:
        'Halfway across India! Switching trains in Kolkata—same unstoppable fire, next stop Assam!',
      signboardTitle: 'HOWRAH • KOLKATA',
      signboardQuote: 'HALFWAY TO GLORY!',
    },
    {
      id: 'assam',
      t: 0.92,
      name: 'Assam Nationals',
      timeLabel: 'Arrival • Emerald Hills',
      headline: 'Welcome to Assam!',
      quote:
        'Misty green tea gardens, fresh mountain air, and the National Archery arena waiting for your name.',
      signboardTitle: 'ASSAM NATIONALS',
      signboardQuote: 'GO SIDDHI! GOLD AWAITS!',
    },
  ],

  finaleLetter: {
    badge: 'GOLD MEDAL WISHES • OLD PANVEL TO ASSAM NATIONALS',
    heading: 'You Are a Champion, Siddhi!',
    paragraphs: [
      'From golden-hour practice sessions and quiet evening Ola scooty rides back home to Old Panvel, to late nights staring at your Olympic Gold dream while your mind races with a thousand thoughts — every single moment of your hard work has built the fearless archer standing in Assam today.',
      'Whenever overthinking tries to creep in at the shooting line, remember Maa’s warm blessing, remember those tight purple-fletched groupings you punch straight into the yellow, and repeat the truth: “I am a Champion.”',
      'Breathe deep, trust your form, enjoy every single arrow, and smile that proud State-Gold smile. From Old Panvel through Kolkata to Assam—and one day straight to the Olympic podium—everyone is cheering endlessly for you!',
    ],
    closingQuote: '“Quiet the doubts, trust the release — bring the National Gold home, Siddhi!”',
  },
};
