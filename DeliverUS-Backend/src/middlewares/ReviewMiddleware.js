import { Review, Order } from '../models/models.js'

const userHasPlacedOrderInRestaurant = async (req, res, next) => {
  try {
    const userId = req.user.id
    const { restaurantId } = req.params

    const order = await Order.findOne({
      where: {
        userId,
        restaurantId
      }
    })

    if (!order) {
      return res.status(409).json({ message: 'You can only review restaurants you have ordered from.' })
    }
    next()
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}

const checkCustomerHasNotReviewed = async (req, res, next) => {
  try {
    const customerId = req.user.id
    const { restaurantId } = req.params

    const existingReview = await Review.findOne({
      where: {
        customerId,
        restaurantId
      }
    })

    if (existingReview) {
      return res.status(409).json({ message: 'You have already reviewed this restaurant.' })
    }
    next()
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}

const checkReviewOwnership = async (req, res, next) => {
  try {
    const review = await Review.findByPk(req.params.reviewId)
    if (!review) {
      return res.status(404).json({ message: 'Review not found' })
    }
    if (review.customerId !== req.user.id) {
      return res.status(403).json({ message: 'You do not have permission to modify this review.' })
    }
    next()
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}

const checkReviewBelongsToRestaurant = async (req, res, next) => {
  const { restaurantId, reviewId } = req.params

  try {
    const review = await Review.findByPk(reviewId)
    if (!review) {
      return res.status(404).json({ message: 'Review not found' })
    }

    // El comparador doble es intencionado por la diferencia de tipo de datos string vs integer
    // eslint-disable-next-line eqeqeq
    if (review.restaurantId != restaurantId) {
      return res.status(409).json({ message: 'Review does not belong to the specified restaurant.' })
    }

    next()
  } catch (err) {
    return res.status(500).json({ message: err.message })
  }
}

export { checkCustomerHasNotReviewed, userHasPlacedOrderInRestaurant, checkReviewOwnership, checkReviewBelongsToRestaurant }
