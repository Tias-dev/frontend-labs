import ItemInfo, { ItemInfoProps } from "@/components/ItemInfo";
import { GetAllItems, GetItemById } from "@/logic/items";
import { Suspense } from "react";

export function generateStaticParams() {
  const items = GetAllItems();

  return items.map((item) => ({
    id: String(item.id),
  }));
}

const RenderItemPage = async ({
  params,
}: {
  params: Promise<{ id: number }>;
}) => {
  const { id } = await params;
  const itemData = GetItemById(id);
  if (itemData === undefined) {
    return (
      <div className="text-red-500 text-bold text-3xl p-10">
        Item not found!
      </div>
    );
  }

  const item: ItemInfoProps = {
    name: itemData.name,
    price: itemData.price,
    photoUrl: itemData.icon_url === undefined ? "/file.svg" : itemData.icon_url,
  };

  return <ItemInfo id={id} itemProps={item} />;
};

const ItemPage = async ({ params }: { params: Promise<{ id: number }> }) => {
  return (
    <Suspense>
      <RenderItemPage params={params} />
    </Suspense>
  );
};

export default ItemPage;
