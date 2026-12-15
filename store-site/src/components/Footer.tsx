const Footer = () => {
  return (
    <div className="absolute bottom-0 w-full">
      <footer className="p-6 dark:bg-gray-100 w-[60%] mx-auto rounded-xl flex flex-col lg:flex-row justify-center text-center lg:justify-between">
        <p>Команда: Боевые пчёлки</p>
        <p>Почта: У пчел нет почты</p>
        <p>
          <a
            href="https://gitverse.ru/fight-bees/InternetStore"
            className="text-blue-500"
          >
            Репозиторий проекта(старый)
          </a>
          <br />
          <a
            href="https://github.com/Tias-dev/frontend-labs/tree/trunk/store-site"
            className="text-blue-500"
          >
            Репозиторий проекта(Текущий)
          </a>
        </p>
      </footer>
    </div>
  );
};

export default Footer;
