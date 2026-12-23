import ball from '../pictures/ball.svg';
import balloon from '../pictures/balloon.svg';
import bird from '../pictures/bird.svg';
import capybara from '../pictures/capybara.svg';
import rabbit from '../pictures/rabbit.svg';

const pictures = { capybara, ball, balloon, rabbit, bird };

type BuddyName = keyof typeof pictures;

export default function Buddy({
  name,
  small = false,
}: {
  name: BuddyName;
  small?: boolean;
}) {
  return (
    <img
      className={small ? 'buddy is-small' : 'buddy'}
      src={pictures[name]}
      alt=""
    />
  );
}
