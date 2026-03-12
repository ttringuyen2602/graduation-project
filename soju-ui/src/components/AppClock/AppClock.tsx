import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DateTime } from 'luxon';

const AppClock = () => {
  const [clock, setClock] = useState(
    DateTime.now().toFormat("yyyy-MM-dd HH:mm:ss 'UTC'ZZ"),
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(DateTime.now().toFormat("yyyy-MM-dd HH:mm:ss 'UTC'ZZ"));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center text-xs lg:text-sm">
      <Clock className="mr-1 mt-[1px]" size={20} />
      {clock}
    </div>
  );
};

export default AppClock;
