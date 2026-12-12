// lib/storage.js
import { supabase } from './supabase'

export const uploadFile = async (file, path) => {
  const fileExt = file.name.split('.').pop()
  const fileName = `${path}.${fileExt}`

  const { data, error } = await supabase.storage
    .from('documents')
    .upload(fileName, file)

  if (error) {
    throw error
  }

  const { data: { publicUrl } } = supabase.storage
    .from('documents')
    .getPublicUrl(fileName)

  return publicUrl
}

export const getFileUrl = (path) => {
  const { data: { publicUrl } } = supabase.storage
    .from('documents')
    .getPublicUrl(path)
  
  return publicUrl
}