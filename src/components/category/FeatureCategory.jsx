//internal import
import CMSkeletonTwo from '@components/preloader/CMSkeleton'
import { getShowingCategory } from '@services/CategoryService'
import CategoryNavigateButton from '@components/category/CategoryNavigateButton'

const FeatureCategory = async () => {
  const { categories, error } = await getShowingCategory()

  return (
    <>
      {error ? (
        <CMSkeletonTwo count={10} height={20} error={error} loading={false} />
      ) : (
        <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-1.5 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0">
          {categories[0]?.children?.map((category, i) => (
            <li className="group snap-start shrink-0" key={i + 1}>
              <CategoryNavigateButton
                icon={category.icon}
                category={{
                  ...category,
                  name: category.name,
                  description: category.description,
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default FeatureCategory
